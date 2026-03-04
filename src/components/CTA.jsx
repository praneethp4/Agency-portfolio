"use client";

export default function CTA() {
    return (
        <section className="section-padding relative overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900" />
            <div className="absolute inset-0 opacity-[0.05]" style={{
                backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)",
                backgroundSize: "30px 30px",
            }} />

            {/* Decorative blobs */}
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gradient-to-bl from-accent-500/20 to-transparent rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-gradient-to-tr from-primary-400/20 to-transparent rounded-full blur-3xl" />

            <div className="relative max-w-4xl mx-auto text-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white/90 text-sm font-medium mb-6 border border-white/10">
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    Launch Your Website This Week
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-6 leading-tight">
                    Ready to Grow Your{" "}
                    <span className="text-accent-400">Business Online?</span>
                </h2>
                <p className="text-lg text-primary-200 mb-10 max-w-2xl mx-auto">
                    Take the first step towards building your online presence. We&apos;ll
                    have your professional website ready in just days.
                </p>

                <div className="flex flex-wrap justify-center gap-4">
                    <a
                        href="#contact"
                        className="group inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-primary-700 font-bold shadow-2xl shadow-black/20 hover:shadow-black/30 hover:scale-105 transition-all duration-300"
                    >
                        Get Your Website
                        <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </a>
                    <a
                        href="#contact"
                        className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border-2 border-white/30 text-white font-bold hover:bg-white/10 hover:border-white/50 hover:scale-105 transition-all duration-300"
                    >
                        Contact Us
                    </a>
                </div>

                {/* Trust indicators */}
                <div className="mt-12 flex flex-wrap justify-center gap-6 text-primary-200 text-sm">
                    <span className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                        No hidden fees
                    </span>
                    <span className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        3-5 day delivery
                    </span>
                    <span className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                        100% satisfaction
                    </span>
                </div>
            </div>
        </section>
    );
}
