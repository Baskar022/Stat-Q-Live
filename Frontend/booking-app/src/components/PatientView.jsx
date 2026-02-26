import { useState } from "react";
import Home from "./Patient/Home";
import Booking from "./Patient/Booking";
import LiveSession from "./Patient/LiveSession";

const doctors = [
    {
        id: "sharma",
        name: "Dr. Sharma",
        department: "Cardiology",
        availability: [
            { day: "Today", slots: ["10:00 AM", "2:00 PM"] },
            { day: "Tomorrow", slots: ["9:00 AM", "1:00 PM", "4:00 PM"] },
        ],
    },
    {
        id: "verma",
        name: "Dr. Verma",
        department: "General Medicine",
        availability: [
            { day: "Today", slots: ["11:00 AM", "3:00 PM"] },
            { day: "Tomorrow", slots: ["10:00 AM", "2:00 PM"] },
        ],
    },
    {
        id: "patel",
        name: "Dr. Patel",
        department: "Neurology",
        availability: [{ day: "Tomorrow", slots: ["9:30 AM", "12:00 PM"] }],
    },
];

const queueItems = [
    { token: 11, status: "waiting" },
    { token: 12, status: "waiting" },
    { token: 13, status: "waiting" },
    { token: 14, status: "you" },
];

function PatientView() {
    const [view, setView] = useState("home");
    const [patientName, setPatientName] = useState("Patient");
    const [doctorName, setDoctorName] = useState("Dr. Sharma");
    const [department, setDepartment] = useState("Cardiology");

    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [selectedDay, setSelectedDay] = useState(null);
    const [selectedSlot, setSelectedSlot] = useState(null);

    const doctor = doctors.find((d) => d.id === selectedDoctor);

    const handleDoctorSelect = (id) => {
        setSelectedDoctor(id);
        setSelectedDay(null);
        setSelectedSlot(null);
    };

    const handleConfirm = () => {
        setPatientName(name || "Patient");
        setDoctorName(doctor?.name || "Doctor");
        setDepartment(doctor?.department || "General");
        setView("live");
    };

    const handleReset = () => {
        setPatientName("Patient");
        setName("");
        setPhone("");
        setSelectedDoctor(null);
        setSelectedDay(null);
        setSelectedSlot(null);
        setView("home");
    };

    return (
        <div className="min-h-screen bg-background">
            {view === "home" && <Home setView={setView} />}

            {view === "booking" && (
                <Booking
                    setView={setView}
                    doctors={doctors}
                    name={name}
                    phone={phone}
                    setName={setName}
                    setPhone={setPhone}
                    selectedDoctor={selectedDoctor}
                    selectedDay={selectedDay}
                    selectedSlot={selectedSlot}
                    setSelectedDoctor={setSelectedDoctor}
                    setSelectedDay={setSelectedDay}
                    setSelectedSlot={setSelectedSlot}
                    handleDoctorSelect={handleDoctorSelect}
                    handleConfirm={handleConfirm}
                />
            )}

            {view === "live" && (
                <LiveSession
                    patientName={patientName}
                    doctorName={doctorName}
                    department={department}
                    queueItems={queueItems}
                    handleReset={handleReset}
                />
            )}
        </div>
    );
}

export default PatientView;