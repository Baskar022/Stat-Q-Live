import { Clock, AlertCircle, RotateCcw } from "lucide-react";

function LiveSession({
    patientName,
    doctorName,
    department,
    queueItems,
    handleReset,
}) {
    return (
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
    );
}

export default LiveSession;