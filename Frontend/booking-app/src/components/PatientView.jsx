import { useState } from "react";
import {
    HeartPulse,
    Stethoscope,
    Calendar,
    Clock,
    AlertCircle,
    RotateCcw,
} from "lucide-react";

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

    // Booking form state
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [selectedDay, setSelectedDay] = useState(null);
    const [selectedSlot, setSelectedSlot] = useState(null);

    const doctor = doctors.find((d) => d.id === selectedDoctor);
    const dayAvailability = doctor?.availability.find((a) => a.day === selectedDay);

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
        <div className="min-h-screen bg-background" key={view}>
            {/* ── VIEW 1: HOME ── */}
            {view === "home" && (
                <div className="animate-view-in flex flex-col items-center justify-center min-h-screen px-6 text-center">
                    <div className="mb-8 rounded-full bg-primary/10 p-5">
                        <HeartPulse className="h-12 w-12 text-primary" />
                    </div>
                    <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                        SmartCare Hospital
                    </h1>
                    <p className="mt-3 max-w-xs text-base text-muted-foreground">
                        Book appointments and track your queue in real-time.
                    </p>
                    <div className="mt-10 flex w-full max-w-xs flex-col gap-3">
                        <button
                            onClick={() => setView("booking")}
                            className="w-full rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:brightness-110 active:scale-[0.98]"
                        >
                            Book Appointment
                        </button>
                        <button
                            onClick={() => setView("live")}
                            className="w-full rounded-xl border border-border bg-card px-6 py-3.5 text-sm font-semibold text-foreground shadow-sm transition-all hover:bg-secondary active:scale-[0.98]"
                        >
                            Track Live Session
                        </button>
                    </div>
                </div>
            )}

            {/* ── VIEW 2: BOOKING ── */}
            {view === "booking" && (
                <div className="animate-view-in flex min-h-screen items-start justify-center px-4 py-12 sm:items-center">
                    <div className="w-full max-w-md rounded-2xl bg-card p-6 shadow-xl sm:p-8">
                        <h2 className="text-xl font-bold text-foreground">Book Appointment</h2>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Fill in your details to reserve a slot.
                        </p>

                        <div className="mt-6 space-y-4">
                            <div>
                                <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Full Name</label>
                                <input
                                    type="text"
                                    placeholder="John Doe"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground shadow-sm transition-all placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/20"
                                />
                            </div>

                            <div>
                                <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Phone Number</label>
                                <input
                                    type="tel"
                                    placeholder="+91 98765 43210"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground shadow-sm transition-all placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/20"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-xs font-medium text-muted-foreground">Select Doctor</label>
                                <div className="space-y-2">
                                    {doctors.map((doc) => (
                                        <button
                                            key={doc.id}
                                            type="button"
                                            onClick={() => handleDoctorSelect(doc.id)}
                                            className={`w-full rounded-xl border px-4 py-3.5 text-left transition-all ${selectedDoctor === doc.id
                                                ? "border-primary bg-primary/5 ring-1 ring-primary/20"
                                                : "border-border bg-card shadow-sm hover:bg-secondary"
                                                }`}
                                        >
                                            <div className="flex items-center gap-3">
                                                <div
                                                    className={`flex h-9 w-9 items-center justify-center rounded-full ${selectedDoctor === doc.id
                                                        ? "bg-primary/10 text-primary"
                                                        : "bg-secondary text-muted-foreground"
                                                        }`}
                                                >
                                                    <Stethoscope className="h-4 w-4" />
                                                </div>
                                                <div>
                                                    <p className="text-sm font-semibold text-foreground">
                                                        {doc.name}{" "}
                                                        <span className="font-normal text-muted-foreground">— {doc.department}</span>
                                                    </p>
                                                    <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
                                                        <Calendar className="h-3 w-3" />
                                                        Available: {doc.availability.map((a) => a.day).join(", ")}
                                                    </p>
                                                </div>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {doctor && (
                                <div className="animate-view-in space-y-3">
                                    <label className="block text-xs font-medium text-muted-foreground">Pick a Day</label>
                                    <div className="flex gap-2">
                                        {doctor.availability.map((a) => (
                                            <button
                                                key={a.day}
                                                type="button"
                                                onClick={() => { setSelectedDay(a.day); setSelectedSlot(null); }}
                                                className={`flex-1 rounded-xl border px-4 py-2.5 text-sm font-medium transition-all ${selectedDay === a.day
                                                    ? "border-primary bg-primary text-primary-foreground"
                                                    : "border-border bg-card text-foreground shadow-sm hover:bg-secondary"
                                                    }`}
                                            >
                                                {a.day}
                                            </button>
                                        ))}
                                    </div>

                                    {dayAvailability && (
                                        <div className="animate-view-in">
                                            <label className="mb-2 block text-xs font-medium text-muted-foreground">Available Slots</label>
                                            <div className="flex flex-wrap gap-2">
                                                {dayAvailability.slots.map((slot) => (
                                                    <button
                                                        key={slot}
                                                        type="button"
                                                        onClick={() => setSelectedSlot(slot)}
                                                        className={`flex items-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-medium transition-all ${selectedSlot === slot
                                                            ? "border-primary bg-primary text-primary-foreground"
                                                            : "border-border bg-card text-foreground shadow-sm hover:bg-secondary"
                                                            }`}
                                                    >
                                                        <Clock className="h-3.5 w-3.5" />
                                                        {slot}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>

                        <button
                            onClick={handleConfirm}
                            disabled={!selectedDoctor || !selectedDay || !selectedSlot}
                            className="mt-6 w-full rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:brightness-110 active:scale-[0.98] disabled:opacity-40 disabled:pointer-events-none"
                        >
                            Confirm Appointment
                        </button>
                        <button
                            onClick={() => setView("home")}
                            className="mt-3 w-full text-center text-sm text-muted-foreground transition-colors hover:text-foreground"
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            )}

            {/* ── VIEW 3: LIVE SESSION ── */}
            {view === "live" && (
                <div className="animate-view-in min-h-screen px-4 py-8 sm:px-6">
                    <div className="mx-auto max-w-md">
                        <div className="mb-6">
                            <h2 className="text-xl font-bold text-foreground">Hello, {patientName}</h2>
                            <p className="text-sm text-muted-foreground">{doctorName} • {department}</p>
                        </div>

                        <div className="overflow-hidden rounded-2xl bg-card shadow-xl">
                            <div className="flex flex-col items-center justify-center bg-primary px-6 py-8">
                                <p className="text-xs font-medium uppercase tracking-widest text-primary-foreground/70">Your Token</p>
                                <p className="mt-1 text-6xl font-extrabold text-primary-foreground">#14</p>
                            </div>
                            <div className="grid grid-cols-3 divide-x divide-border px-2 py-5">
                                <div className="text-center">
                                    <p className="text-xs text-muted-foreground">Now Serving</p>
                                    <p className="mt-1 text-lg font-bold text-foreground">#10</p>
                                </div>
                                <div className="text-center">
                                    <p className="text-xs text-muted-foreground">Before You</p>
                                    <p className="mt-1 text-lg font-bold text-foreground">3</p>
                                </div>
                                <div className="text-center">
                                    <p className="text-xs text-muted-foreground">Est. Wait</p>
                                    <div className="mt-1 flex items-center justify-center gap-1">
                                        <Clock className="h-3.5 w-3.5 text-success" />
                                        <p className="text-lg font-bold text-success">45 Min</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-4 flex items-start gap-3 rounded-xl bg-warning-bg px-4 py-3.5">
                            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-warning" />
                            <p className="text-sm font-medium text-warning-foreground">
                                Almost your turn! Only 3 patients left. Please be ready.
                            </p>
                        </div>

                        <div className="mt-6">
                            <h3 className="mb-3 text-sm font-semibold text-foreground">Live Queue</h3>
                            <div className="space-y-2">
                                {queueItems.map((item) => (
                                    <div
                                        key={item.token}
                                        className={`flex items-center justify-between rounded-xl px-4 py-3 transition-all ${item.status === "you"
                                            ? "bg-primary/10 ring-1 ring-primary/20"
                                            : "bg-card shadow-sm"
                                            }`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <span className={`text-sm font-bold ${item.status === "you" ? "text-primary" : "text-foreground"}`}>
                                                #{item.token}
                                            </span>
                                            <span className="text-xs text-muted-foreground">
                                                {item.status === "you" ? "" : "Waiting"}
                                            </span>
                                        </div>
                                        {item.status === "you" && (
                                            <span className="rounded-full bg-primary px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-primary-foreground">
                                                YOU
                                            </span>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>

                        <button
                            onClick={handleReset}
                            className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-card px-6 py-3 text-sm font-medium text-muted-foreground shadow-sm transition-all hover:text-foreground active:scale-[0.98]"
                        >
                            <RotateCcw className="h-4 w-4" />
                            End Session / Reset
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PatientView;