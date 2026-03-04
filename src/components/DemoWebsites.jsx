"use client";

const demos = [
    {
        title: "Bakery Website",
        category: "Food & Beverage",
        features: ["Menu Display", "Cake Ordering", "Pickup Scheduling", "Gallery"],
        gradient: "from-amber-400 to-orange-500",
        bgGradient: "from-amber-50 to-orange-50",
        accent: "text-amber-600",
        accentBg: "bg-amber-100",
        mockup: {
            nav: "Sweet Delights Bakery",
            heroText: "Fresh Baked Daily",
            cards: ["🎂 Cakes", "🍞 Breads", "🧁 Pastries"],
        },
    },
    {
        title: "Travel Agency Website",
        category: "Travel & Tourism",
        features: ["Tour Packages", "Availability Check", "Booking Enquiry", "Destinations"],
        gradient: "from-sky-400 to-blue-500",
        bgGradient: "from-sky-50 to-blue-50",
        accent: "text-sky-600",
        accentBg: "bg-sky-100",
        mockup: {
            nav: "Wanderlust Travels",
            heroText: "Explore The World",
            cards: ["🏔️ Mountains", "🏖️ Beaches", "🏛️ Heritage"],
        },
    },
    {
        title: "Gym Website",
        category: "Health & Fitness",
        features: ["Membership Plans", "Slot Booking", "Trainer Schedule", "Pricing"],
        gradient: "from-emerald-400 to-green-500",
        bgGradient: "from-emerald-50 to-green-50",
        accent: "text-emerald-600",
        accentBg: "bg-emerald-100",
        mockup: {
            nav: "FitZone Gym",
            heroText: "Transform Your Body",
            cards: ["💪 Workout", "🧘 Yoga", "🏋️ Training"],
        },
    },
    {
        title: "Grocery Store Website",
        category: "Retail",
        features: ["Product Catalog", "Add to Cart", "Online Checkout", "Delivery Slots"],
        gradient: "from-violet-400 to-purple-500",
        bgGradient: "from-violet-50 to-purple-50",
        accent: "text-violet-600",
        accentBg: "bg-violet-100",
        mockup: {
            nav: "FreshMart Grocery",
            heroText: "Shop Fresh Online",
            cards: ["🥬 Veggies", "🍎 Fruits", "🥛 Dairy"],
        },
    },
];

function DemoCard({ demo }) {
    return (
        <div className="group relative bg-white rounded-2xl border border-surface-100 overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-primary-500/10 transition-all duration-500 hover:-translate-y-2">
            {/* Preview Mockup */}
            <div className={`relative bg-gradient-to-br ${demo.bgGradient} p-5 pb-0 overflow-hidden`}>
                <div className="bg-white rounded-t-xl shadow-lg overflow-hidden transform group-hover:scale-[1.02] transition-transform duration-500">
                    {/* Browser bar */}
                    <div className="flex items-center gap-1.5 px-3 py-2 bg-surface-50 border-b border-surface-100">
                        <div className="flex gap-1">
                            <div className="w-2 h-2 rounded-full bg-red-300" />
                            <div className="w-2 h-2 rounded-full bg-yellow-300" />
                            <div className="w-2 h-2 rounded-full bg-green-300" />
                        </div>
                        <div className="flex-1 ml-2 h-4 rounded bg-surface-100 flex items-center px-2">
                            <span className="text-[8px] text-surface-400">{demo.mockup.nav.toLowerCase().replace(/\s/g, "")}.com</span>
                        </div>
                    </div>
                    {/* Mockup content */}
                    <div className="p-4 space-y-3">
                        <div className="flex items-center justify-between">
                            <span className="text-[10px] font-bold text-surface-800">{demo.mockup.nav}</span>
                            <div className="flex gap-2">
                                {["Home", "Menu", "Contact"].map((l) => (
                                    <span key={l} className="text-[7px] text-surface-400">{l}</span>
                                ))}
                            </div>
                        </div>
                        <div className={`h-16 rounded-lg bg-gradient-to-r ${demo.gradient} flex items-center justify-center`}>
                            <span className="text-white text-xs font-bold">{demo.mockup.heroText}</span>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                            {demo.mockup.cards.map((card) => (
                                <div key={card} className="h-10 rounded-lg bg-surface-50 flex items-center justify-center">
                                    <span className="text-[9px]">{card}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Card Body */}
            <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${demo.accentBg} ${demo.accent}`}>
                        {demo.category}
                    </span>
                </div>
                <h3 className="text-xl font-bold text-surface-900 mb-3">{demo.title}</h3>
                <div className="flex flex-wrap gap-2 mb-5">
                    {demo.features.map((f, i) => (
                        <span key={i} className="flex items-center gap-1 text-xs text-surface-600">
                            <svg className={`w-3.5 h-3.5 ${demo.accent}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                            {f}
                        </span>
                    ))}
                </div>
                <button className={`w-full py-2.5 rounded-xl bg-gradient-to-r ${demo.gradient} text-white text-sm font-semibold shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300`}>
                    View Demo
                </button>
            </div>
        </div>
    );
}

export default function DemoWebsites() {
    return (
        <section id="demos" className="section-padding bg-white relative overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <span className="inline-block px-4 py-1.5 rounded-full bg-primary-50 text-primary-600 text-sm font-semibold mb-4">
                        Our Work
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-surface-900 mb-4">
                        Demo <span className="gradient-text">Websites</span>
                    </h2>
                    <p className="text-lg text-surface-600 max-w-2xl mx-auto">
                        Explore our industry-specific website demos built for real business needs.
                    </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-8">
                    {demos.map((demo, i) => (
                        <DemoCard key={i} demo={demo} />
                    ))}
                </div>
            </div>
        </section>
    );
}
