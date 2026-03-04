"use client";

const testimonials = [
    {
        name: "Anita Sharma",
        business: "Sweet Delights Bakery",
        review: "WebLaunch transformed our business! We now get cake orders online daily. Our revenue has increased by 40% since launching the website.",
        rating: 5,
        avatar: "AS",
        gradient: "from-amber-400 to-orange-500",
    },
    {
        name: "Rajesh Kumar",
        business: "FitZone Gym",
        review: "The booking system is a game-changer. Members can book slots online and we manage everything from one dashboard. Highly recommended!",
        rating: 5,
        avatar: "RK",
        gradient: "from-emerald-400 to-teal-500",
    },
    {
        name: "Priya Patel",
        business: "Wanderlust Travels",
        review: "Our enquiries tripled after getting our website. The tour package showcase looks professional and customers love the easy booking process.",
        rating: 5,
        avatar: "PP",
        gradient: "from-sky-400 to-blue-500",
    },
];

export default function Testimonials() {
    return (
        <section id="testimonials" className="section-padding bg-surface-50 relative overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <span className="inline-block px-4 py-1.5 rounded-full bg-primary-50 text-primary-600 text-sm font-semibold mb-4">
                        Testimonials
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-surface-900 mb-4">
                        What Our <span className="gradient-text">Clients Say</span>
                    </h2>
                    <p className="text-lg text-surface-600 max-w-2xl mx-auto">
                        Hear from business owners who transformed their online presence with us.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    {testimonials.map((t, i) => (
                        <div
                            key={i}
                            className="group relative p-7 rounded-2xl bg-white border border-surface-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                        >
                            {/* Quote icon */}
                            <div className="absolute top-6 right-6 text-primary-100">
                                <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151C7.546 6.068 5.983 8.789 5.983 11h4v10H0z" />
                                </svg>
                            </div>

                            {/* Stars */}
                            <div className="flex gap-1 mb-4">
                                {Array.from({ length: t.rating }).map((_, j) => (
                                    <svg key={j} className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                ))}
                            </div>

                            <p className="text-surface-600 text-sm leading-relaxed mb-6">
                                &quot;{t.review}&quot;
                            </p>

                            <div className="flex items-center gap-3 pt-4 border-t border-surface-100">
                                <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${t.gradient} flex items-center justify-center text-white text-sm font-bold shadow-lg`}>
                                    {t.avatar}
                                </div>
                                <div>
                                    <div className="text-sm font-bold text-surface-900">{t.name}</div>
                                    <div className="text-xs text-surface-500">{t.business}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
