"use client";

const services = [
    {
        icon: (
            <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
            </svg>
        ),
        title: "Website Development",
        description: "Custom-designed, mobile-responsive websites that showcase your brand and convert visitors into customers.",
        gradient: "from-primary-500 to-indigo-600",
        bg: "bg-primary-50",
    },
    {
        icon: (
            <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5m-9-6h.008v.008H12v-.008zM12 15h.008v.008H12V15zm0 2.25h.008v.008H12v-.008zM9.75 15h.008v.008H9.75V15zm0 2.25h.008v.008H9.75v-.008zM7.5 15h.008v.008H7.5V15zm0 2.25h.008v.008H7.5v-.008zm6.75-4.5h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008V15zm0 2.25h.008v.008h-.008v-.008zm2.25-4.5h.008v.008H16.5v-.008zm0 2.25h.008v.008H16.5V15z" />
            </svg>
        ),
        title: "Online Booking Systems",
        description: "Let your customers book appointments, reserve tables, or schedule services 24/7 from any device.",
        gradient: "from-emerald-500 to-teal-600",
        bg: "bg-emerald-50",
    },
    {
        icon: (
            <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
            </svg>
        ),
        title: "Online Ordering Websites",
        description: "Full-featured online ordering systems with menus, cart, and checkout for food and retail businesses.",
        gradient: "from-orange-500 to-amber-600",
        bg: "bg-orange-50",
    },
    {
        icon: (
            <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
        title: "Appointment Scheduling",
        description: "Automated scheduling systems that help clients book time slots while you manage your calendar effortlessly.",
        gradient: "from-violet-500 to-purple-600",
        bg: "bg-violet-50",
    },
    {
        icon: (
            <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17l-5.1-3.06a1.5 1.5 0 01-.58-2.04L9.66 3.88a1.5 1.5 0 012.04-.58l5.1 3.06a7.5 7.5 0 01-5.38 8.81zM20.25 9.527a7.5 7.5 0 01-5.38 8.81m5.38-8.81A7.5 7.5 0 0115.465.71m4.785 8.817l-1.607 2.783a1.5 1.5 0 01-2.04.58l-5.1-3.06" />
            </svg>
        ),
        title: "Website Maintenance",
        description: "Ongoing updates, security patches, and content management so your website stays fresh and functional.",
        gradient: "from-rose-500 to-pink-600",
        bg: "bg-rose-50",
    },
];

export default function Services() {
    return (
        <section id="services" className="section-padding bg-surface-50 relative overflow-hidden">
            <div className="absolute inset-0 opacity-[0.02]" style={{
                backgroundImage: "radial-gradient(circle, #4f46e5 1px, transparent 1px)",
                backgroundSize: "32px 32px",
            }} />

            <div className="relative max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <span className="inline-block px-4 py-1.5 rounded-full bg-primary-50 text-primary-600 text-sm font-semibold mb-4">
                        What We Offer
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-surface-900 mb-4">
                        Our <span className="gradient-text">Services</span>
                    </h2>
                    <p className="text-lg text-surface-600 max-w-2xl mx-auto">
                        Everything your business needs to establish and grow its online presence.
                    </p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className={`group relative p-7 rounded-2xl bg-white border border-surface-100 hover:border-transparent shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden ${index === 4 ? "sm:col-span-2 lg:col-span-1" : ""
                                }`}
                        >
                            {/* Gradient overlay on hover */}
                            <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500`} />

                            <div className={`relative w-14 h-14 rounded-2xl ${service.bg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                                <div className="text-surface-700">{service.icon}</div>
                            </div>
                            <h3 className="relative text-xl font-bold text-surface-900 mb-3">
                                {service.title}
                            </h3>
                            <p className="relative text-surface-600 text-sm leading-relaxed">
                                {service.description}
                            </p>

                            {/* Arrow on hover */}
                            <div className="relative mt-5 flex items-center text-primary-600 text-sm font-semibold opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                                Learn More
                                <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
