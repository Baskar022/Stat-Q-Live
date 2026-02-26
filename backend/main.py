# This is the backend API
from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import create_engine, Column, Integer, String
from sqlalchemy.orm import declarative_base, sessionmaker, Session
from pydantic import BaseModel

# --- 1. DATABASE SETUP (SQLite) ---
SQLALCHEMY_DATABASE_URL = "sqlite:///./statq.db"
engine = create_engine(SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

# --- 2. DATABASE MODELS ---
class Doctor(Base):
    __tablename__ = "doctors"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    department = Column(String)

class Patient(Base):
    __tablename__ = "patients"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    phone = Column(String, nullable=True)
    doctor_id = Column(Integer)
    token_number = Column(Integer)
    status = Column(String, default="WAITING") # Can be WAITING or COMPLETED

# --- 3. PYDANTIC SCHEMAS (For incoming data) ---
class PatientCreate(BaseModel):
    name: str
    phone: str = None
    doctor_id: int

# --- 4. FASTAPI APP INIT ---
app = FastAPI(title="Stat-Q API")

# Allow Frontend to talk to Backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# --- 5. STARTUP EVENT (Create Tables & Add Dummy Doctors) ---
@app.on_event("startup")
def startup_event():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    # If no doctors exist, add 3 for the demo
    if db.query(Doctor).count() == 0:
        db.add_all([
            Doctor(name="Dr. Sharma", department="Cardiology"),
            Doctor(name="Dr. Gupta", department="Orthopedics"),
            Doctor(name="Dr. Patel", department="General Medicine")
        ])
        db.commit()
    db.close()

# --- 6. API ENDPOINTS ---

@app.get("/")
def read_root():
    return {"message": "Stat-Q Backend is Live!"}

@app.get("/doctors")
def get_doctors(db: Session = Depends(get_db)):
    return db.query(Doctor).all()

@app.post("/book")
def book_patient(patient: PatientCreate, db: Session = Depends(get_db)):
    # Calculate how many people are waiting ahead of them
    waiting_count = db.query(Patient).filter(Patient.doctor_id == patient.doctor_id, Patient.status == "WAITING").count()
    # Calculate their exact token number (total patients for this doctor today + 1)
    total_today = db.query(Patient).filter(Patient.doctor_id == patient.doctor_id).count()
    
    new_patient = Patient(
        name=patient.name,
        phone=patient.phone,
        doctor_id=patient.doctor_id,
        token_number=total_today + 1,
        status="WAITING"
    )
    db.add(new_patient)
    db.commit()
    db.refresh(new_patient)
    
    # Simple Math Logic: 15 mins per waiting patient
    return {
        "patient_id": new_patient.id,
        "token_number": new_patient.token_number,
        "estimated_wait_mins": waiting_count * 15 
    }

@app.get("/queue/{doctor_id}")
def get_queue(doctor_id: int, db: Session = Depends(get_db)):
    # Returns all waiting patients for a specific doctor
    return db.query(Patient).filter(Patient.doctor_id == doctor_id, Patient.status == "WAITING").all()

@app.post("/next/{doctor_id}")
def next_patient(doctor_id: int, db: Session = Depends(get_db)):
    # Find the oldest waiting patient and mark them completed
    first_waiting = db.query(Patient).filter(Patient.doctor_id == doctor_id, Patient.status == "WAITING").order_by(Patient.id.asc()).first()
    if first_waiting:
        first_waiting.status = "COMPLETED"
        db.commit()
        return {"message": f"Token {first_waiting.token_number} is now completed."}
    return {"message": "No patients waiting in queue."}

@app.get("/admin/dashboard")
def admin_dashboard(db: Session = Depends(get_db)):
    # The God-View for the Receptionist and TV Screen
    doctors = db.query(Doctor).all()
    dashboard = []
    for doc in doctors:
        waiting = db.query(Patient).filter(Patient.doctor_id == doc.id, Patient.status == "WAITING").count()
        serving = db.query(Patient).filter(Patient.doctor_id == doc.id, Patient.status == "COMPLETED").order_by(Patient.id.desc()).first()
        
        serving_token = serving.token_number if serving else "None"
        dashboard.append({
            "doctor_id": doc.id,
            "doctor_name": doc.name,
            "serving_token": serving_token,
            "waiting_count": waiting
        })
    return dashboard