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

# --- 2. DATABASE MODELS (UPGRADED) ---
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
    appointment_date = Column(String) # NEW: e.g., "Today" or "Tomorrow" or "2026-02-27"
    appointment_time = Column(String) # NEW: e.g., "09:30 AM"
    token_number = Column(Integer)
    status = Column(String, default="WAITING") # Can be WAITING or COMPLETED

# --- 3. PYDANTIC SCHEMAS (UPGRADED) ---
class PatientCreate(BaseModel):
    name: str
    phone: str = None
    doctor_id: int
    appointment_date: str
    appointment_time: str

# --- 4. FASTAPI APP INIT ---
app = FastAPI(title="Stat-Q API (Scheduled Edition)")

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

# --- 5. STARTUP EVENT ---
@app.on_event("startup")
def startup_event():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    if db.query(Doctor).count() == 0:
        db.add_all([
            Doctor(name="Dr. Sharma", department="Cardiology"),
            Doctor(name="Dr. Verma", department="General Medicine"),
            Doctor(name="Dr. Patel", department="Neurology")
        ])
        db.commit()
    db.close()

# --- 6. API ENDPOINTS ---

@app.get("/doctors")
def get_doctors(db: Session = Depends(get_db)):
    return db.query(Doctor).all()

@app.post("/book")
def book_patient(patient: PatientCreate, db: Session = Depends(get_db)):
    # Calculate how many people are waiting ahead of them for that SPECIFIC day
    waiting_count = db.query(Patient).filter(
        Patient.doctor_id == patient.doctor_id, 
        Patient.appointment_date == patient.appointment_date,
        Patient.status == "WAITING"
    ).count()
    
    # Calculate their exact token number for that day
    total_today = db.query(Patient).filter(
        Patient.doctor_id == patient.doctor_id,
        Patient.appointment_date == patient.appointment_date
    ).count()
    
    new_patient = Patient(
        name=patient.name,
        phone=patient.phone,
        doctor_id=patient.doctor_id,
        appointment_date=patient.appointment_date,
        appointment_time=patient.appointment_time,
        token_number=total_today + 1,
        status="WAITING"
    )
    db.add(new_patient)
    db.commit()
    db.refresh(new_patient)
    
    return {
        "patient_id": new_patient.id,
        "token_number": new_patient.token_number,
        "appointment_date": new_patient.appointment_date,
        "appointment_time": new_patient.appointment_time,
        "estimated_wait_mins": waiting_count * 15 
    }

@app.get("/queue/{doctor_id}")
def get_queue(doctor_id: int, date: str = None, db: Session = Depends(get_db)):
    # Now supports filtering by date!
    query = db.query(Patient).filter(Patient.doctor_id == doctor_id, Patient.status == "WAITING")
    if date:
        query = query.filter(Patient.appointment_date == date)
    return query.all()

@app.post("/next/{doctor_id}")
def next_patient(doctor_id: int, db: Session = Depends(get_db)):
    first_waiting = db.query(Patient).filter(Patient.doctor_id == doctor_id, Patient.status == "WAITING").order_by(Patient.id.asc()).first()
    if first_waiting:
        first_waiting.status = "COMPLETED"
        db.commit()
        return {"message": f"Token {first_waiting.token_number} at {first_waiting.appointment_time} is now completed."}
    return {"message": "No patients waiting in queue."}