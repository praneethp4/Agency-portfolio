"use client";

const tiers = [
    {
        name: "Basic Website",
        price: "₹4,999",
        period: "one-time",
        description: "Perfect for businesses just getting started online",
        features: [
            "Business information pages",
            "Contact form",
            "Mobile responsive design",
            "Google Maps integration",
            "Social media links",
            "Basic SEO setup",
        ],
        cta: "Get Started",
        popular: false,
        gradient: "from-surface-600 to-surface-800",
    },
    {
        name: "Business Website",
        price: "₹14,999",
        period: "one-time",
        description: "For businesses ready to grow with online features",
        features: [
            "Everything in Basic",
            "Online booking system",
            "Customer login portal",
            "Service/Product catalog",
            "WhatsApp integration",
            "Advanced SEO optimization",
            "Google Analytics setup",
            "Priority support",
        ],
        cta: "Get Started",
        popular: true,
        gradient: "from-primary-500 to-primary-700",
    },
    {
        name: "Advanced Website",
        price: "₹29,999",
        period: "one-time",
        description: "Full-featured solution for serious business growth",
        features: [
            "Everything in Business",
            "Online ordering system",
            "Payment integration",
            "Admin dashboard",
            "Email notifications",
            "Custom features",
            "Performance optimization",
            "Dedicated support",
            "Monthly maintenance",
        ],
        cta: "Get Started",
        popular: false,
        gradient: "from-violet-500 to-purple-700",
    },
];

export default function Pricing() {
    return (
        <section id="pricing" className="section-padding bg-white relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-to-br from-primary-100/30 to-violet-100/30 rounded-full blur-3xl" />

            <div className="relative max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <span className="inline-block px-4 py-1.5 rounded-full bg-primary-50 text-primary-600 text-sm font-semibold mb-4">
                        Pricing
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-surface-900 mb-4">
                        Simple, <span className="gradient-text">Transparent</span> Pricing
                    </h2>
                    <p className="text-lg text-surface-600 max-w-2xl mx-auto">
                        Affordable plans designed for small businesses. No hidden fees, no surprises.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
                    {tiers.map((tier, i) => (
                        <div
                            key={i}
                            className={`relative p-7 rounded-2xl transition-all duration-300 hover:-translate-y-2 ${tier.popular
                                ? "bg-gradient-to-br from-primary-600 to-primary-800 text-white shadow-2xl shadow-primary-500/30 scale-105 z-10"
                                : "bg-white border border-surface-100 shadow-sm hover:shadow-xl"
                                }`}
                        >
                            {tier.popular && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-accent-500 text-white text-xs font-bold shadow-lg">
                                    Most Popular
                                </div>
                            )}
                            <h3
                                className={`text-xl font-bold mb-2 ${tier.popular ? "text-white" : "text-surface-900"
                                    }`}
                            >
                                {tier.name}
                            </h3>
                            <p
                                className={`text-sm mb-5 ${tier.popular ? "text-primary-200" : "text-surface-500"
                                    }`}
                            >
                                {tier.description}
                            </p>
                            <div className="flex items-baseline gap-1 mb-6">
                                <span
                                    className={`text-4xl font-extrabold ${tier.popular ? "text-white" : "text-surface-900"
                                        }`}
                                >
                                    {tier.price}
                                </span>
                                <span
                                    className={`text-sm ${tier.popular ? "text-primary-200" : "text-surface-500"
                                        }`}
                                >
                                    /{tier.period}
                                </span>
                            </div>

                            <ul className="space-y-3 mb-8">
                                {tier.features.map((f, j) => (
                                    <li key={j} className="flex items-start gap-2">
                                        <svg
                                            className={`w-5 h-5 flex-shrink-0 mt-0.5 ${tier.popular ? "text-primary-200" : "text-primary-500"
                                                }`}
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                            strokeWidth={2}
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                        </svg>
                                        <span
                                            className={`text-sm ${tier.popular ? "text-primary-100" : "text-surface-600"
                                                }`}
                                        >
                                            {f}
                                        </span>
                                    </li>
                                ))}
                            </ul>

                            <a
                                href="#contact"
                                className={`block w-full py-3 rounded-xl text-center text-sm font-semibold transition-all duration-300 hover:scale-[1.02] ${tier.popular
                                    ? "bg-white text-primary-700 shadow-lg hover:shadow-xl"
                                    : `bg-gradient-to-r ${tier.gradient} text-white shadow-lg hover:shadow-xl`
                                    }`}
                            >
                                {tier.cta}
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
