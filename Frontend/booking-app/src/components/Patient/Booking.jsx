import { Stethoscope, Calendar, Clock } from "lucide-react";

function Booking({
    setView,
    doctors,
    name,
    phone,
    setName,
    setPhone,
    selectedDoctor,
    selectedDay,
    selectedSlot,
    setSelectedDoctor,
    setSelectedDay,
    setSelectedSlot,
    handleDoctorSelect,
    handleConfirm,
}) {
    const doctor = doctors.find((d) => d.id === selectedDoctor);
    const dayAvailability = doctor?.availability.find(
        (a) => a.day === selectedDay
    );

    return (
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
    );
}

export default Booking;