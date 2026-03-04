"use client";
import { useEffect, useRef } from "react";

export default function Hero() {
    const heroRef = useRef(null);

    useEffect(() => {
        const el = heroRef.current;
        if (el) el.classList.add("animate-fade-in");
    }, []);

    return (
        <section
            ref={heroRef}
            id="hero"
            className="relative min-h-screen flex items-center overflow-hidden"
        >
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-primary-100/50" />
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-primary-200/40 to-transparent rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-accent-400/10 to-transparent rounded-full blur-3xl" />

            {/* Grid Pattern */}
            <div className="absolute inset-0 opacity-[0.03]" style={{
                backgroundImage: "radial-gradient(circle, #4f46e5 1px, transparent 1px)",
                backgroundSize: "40px 40px",
            }} />

            {/* Floating elements */}
            <div className="absolute top-32 left-[10%] w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-400/20 to-primary-600/20 animate-float" style={{ animationDelay: "0s" }} />
            <div className="absolute top-48 right-[15%] w-12 h-12 rounded-full bg-gradient-to-br from-accent-400/20 to-accent-600/20 animate-float" style={{ animationDelay: "2s" }} />
            <div className="absolute bottom-32 left-[20%] w-20 h-20 rounded-3xl bg-gradient-to-br from-primary-300/15 to-primary-500/15 animate-float" style={{ animationDelay: "4s" }} />

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left Content */}
                    <div className="animate-slide-up" style={{ animationDelay: "0.2s", opacity: 0 }}>
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-6">
                            <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
                            Affordable Websites for Local Businesses
                        </div>
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-surface-900 mb-6">
                            Helping Local{" "}
                            <span className="gradient-text">Businesses</span>{" "}
                            Go Online
                        </h1>
                        <p className="text-lg sm:text-xl text-surface-600 mb-8 max-w-xl leading-relaxed">
                            We build affordable professional websites with booking, ordering,
                            and customer management features for small businesses.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <a
                                href="#demos"
                                className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-primary-600 to-primary-500 text-white font-semibold shadow-xl shadow-primary-500/30 hover:shadow-primary-500/50 hover:scale-105 transition-all duration-300"
                            >
                                View Demo Websites
                                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </a>
                            <a
                                href="#contact"
                                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border-2 border-primary-200 text-primary-700 font-semibold hover:bg-primary-50 hover:border-primary-300 hover:scale-105 transition-all duration-300"
                            >
                                Get Your Website
                            </a>
                        </div>

                        {/* Highlights */}
                        <div className="mt-12 flex flex-wrap gap-4">
                            {[
                                { icon: "⚡", label: "Fast 3-Day Delivery" },
                                { icon: "💰", label: "Affordable Pricing" },
                                { icon: "📱", label: "Mobile Friendly" },
                            ].map((item) => (
                                <div key={item.label} className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 border border-surface-100 shadow-sm">
                                    <span>{item.icon}</span>
                                    <span className="text-sm font-medium text-surface-700">{item.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Illustration */}
                    <div className="hidden lg:flex justify-center animate-slide-in-right" style={{ animationDelay: "0.4s", opacity: 0 }}>
                        <div className="relative w-full max-w-lg">
                            {/* Browser mockup */}
                            <div className="bg-white rounded-2xl shadow-2xl shadow-primary-500/10 border border-surface-200 overflow-hidden">
                                <div className="flex items-center gap-2 px-4 py-3 bg-surface-50 border-b border-surface-100">
                                    <div className="flex gap-1.5">
                                        <div className="w-3 h-3 rounded-full bg-red-400" />
                                        <div className="w-3 h-3 rounded-full bg-yellow-400" />
                                        <div className="w-3 h-3 rounded-full bg-green-400" />
                                    </div>
                                    <div className="flex-1 mx-4">
                                        <div className="w-full h-6 rounded-md bg-surface-100 flex items-center px-3">
                                            <span className="text-[10px] text-surface-400">yourbusiness.com</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="p-6">
                                    <div className="space-y-4">
                                        <div className="h-6 bg-gradient-to-r from-primary-200 to-primary-100 rounded-lg w-3/4" />
                                        <div className="h-4 bg-surface-100 rounded w-full" />
                                        <div className="h-4 bg-surface-100 rounded w-5/6" />
                                        <div className="grid grid-cols-3 gap-3 mt-6">
                                            <div className="h-20 bg-gradient-to-br from-primary-100 to-primary-50 rounded-lg" />
                                            <div className="h-20 bg-gradient-to-br from-accent-100 to-orange-50 rounded-lg" />
                                            <div className="h-20 bg-gradient-to-br from-emerald-100 to-green-50 rounded-lg" />
                                        </div>
                                        <div className="flex gap-3 mt-4">
                                            <div className="h-10 px-6 bg-primary-500 rounded-lg" />
                                            <div className="h-10 px-6 bg-surface-100 rounded-lg flex-1" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Floating notification cards */}
                            <div className="absolute -top-4 -right-4 bg-white rounded-xl shadow-lg p-3 flex items-center gap-2 animate-float" style={{ animationDelay: "1s" }}>
                                <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center">
                                    <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <div>
                                    <div className="text-xs font-semibold text-surface-800">New Booking!</div>
                                    <div className="text-[10px] text-surface-400">2 min ago</div>
                                </div>
                            </div>

                            <div className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-lg p-3 flex items-center gap-2 animate-float" style={{ animationDelay: "3s" }}>
                                <div className="w-8 h-8 rounded-lg bg-primary-100 flex items-center justify-center">
                                    <svg className="w-4 h-4 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <div className="text-xs font-semibold text-surface-800">Order Received</div>
                                    <div className="text-[10px] text-surface-400">₹2,500</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-pulse">
                <span className="text-xs text-surface-400 font-medium">Scroll to explore</span>
                <svg className="w-5 h-5 text-surface-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
            </div>
        </section>
    );
}
