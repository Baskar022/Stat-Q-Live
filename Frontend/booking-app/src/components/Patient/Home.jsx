import { HeartPulse } from "lucide-react";

function Home({ setView }) {
    return (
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
    );
}

export default Home;