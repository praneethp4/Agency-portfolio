"use client";

const templates = [
    {
        name: "Bakery Website Template",
        icon: "🍰",
        features: ["Menu showcase", "Online ordering", "Gallery", "Review section"],
        gradient: "from-amber-400 to-orange-500",
        shadow: "shadow-amber-500/20",
    },
    {
        name: "Gym Website Template",
        icon: "💪",
        features: ["Class schedules", "Membership plans", "Trainer profiles", "Booking"],
        gradient: "from-emerald-400 to-teal-500",
        shadow: "shadow-emerald-500/20",
    },
    {
        name: "Travel Agency Template",
        icon: "✈️",
        features: ["Tour packages", "Destination gallery", "Itineraries", "Enquiry form"],
        gradient: "from-sky-400 to-blue-500",
        shadow: "shadow-sky-500/20",
    },
    {
        name: "Grocery Store Template",
        icon: "🛒",
        features: ["Product catalog", "Cart & checkout", "Category filters", "Delivery slots"],
        gradient: "from-violet-400 to-purple-500",
        shadow: "shadow-violet-500/20",
    },
    {
        name: "Salon & Spa Template",
        icon: "💇",
        features: ["Service list", "Appointment booking", "Stylist profiles", "Gallery"],
        gradient: "from-pink-400 to-rose-500",
        shadow: "shadow-pink-500/20",
    },
    {
        name: "Restaurant Template",
        icon: "🍽️",
        features: ["Digital menu", "Table reservation", "Online ordering", "Reviews"],
        gradient: "from-red-400 to-orange-500",
        shadow: "shadow-red-500/20",
    },
];

export default function IndustryTemplates() {
    return (
        <section id="templates" className="section-padding bg-surface-50 relative overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <span className="inline-block px-4 py-1.5 rounded-full bg-primary-50 text-primary-600 text-sm font-semibold mb-4">
                        Ready to Launch
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-surface-900 mb-4">
                        Industry <span className="gradient-text">Templates</span>
                    </h2>
                    <p className="text-lg text-surface-600 max-w-2xl mx-auto">
                        Pre-built templates designed for specific industries. Launch your website in days, not weeks.
                    </p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {templates.map((template, i) => (
                        <div
                            key={i}
                            className="group p-6 rounded-2xl bg-white border border-surface-100 hover:border-transparent shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 relative overflow-hidden"
                        >
                            {/* Gradient top accent */}
                            <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${template.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                            <div className="text-4xl mb-4">{template.icon}</div>
                            <h3 className="text-lg font-bold text-surface-900 mb-3">{template.name}</h3>
                            <ul className="space-y-2 mb-5">
                                {template.features.map((f, j) => (
                                    <li key={j} className="flex items-center gap-2 text-sm text-surface-600">
                                        <svg className="w-4 h-4 text-primary-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                        </svg>
                                        {f}
                                    </li>
                                ))}
                            </ul>
                            <button className={`w-full py-2.5 rounded-xl bg-gradient-to-r ${template.gradient} text-white text-sm font-semibold ${template.shadow} shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300`}>
                                Use This Template
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
