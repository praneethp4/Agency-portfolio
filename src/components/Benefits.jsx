"use client";

const benefits = [
    {
        icon: "💰",
        title: "Affordable for Small Businesses",
        description: "Budget-friendly pricing designed specifically for local businesses without breaking the bank.",
    },
    {
        icon: "⚡",
        title: "Fast Delivery",
        description: "Get your website up and running in just 3-5 business days with our streamlined process.",
    },
    {
        icon: "🏭",
        title: "Industry-Specific Features",
        description: "Every website comes with features tailored to your specific industry and business needs.",
    },
    {
        icon: "📱",
        title: "Mobile-Friendly Websites",
        description: "All websites are fully responsive and look stunning on phones, tablets, and desktops.",
    },
    {
        icon: "🛡️",
        title: "Dedicated Support",
        description: "Get ongoing support and assistance whenever you need help with your website.",
    },
    {
        icon: "📈",
        title: "SEO Optimized",
        description: "Your website is built to rank on Google so local customers can find your business easily.",
    },
];

export default function Benefits() {
    return (
        <section id="benefits" className="section-padding bg-white relative overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <span className="inline-block px-4 py-1.5 rounded-full bg-primary-50 text-primary-600 text-sm font-semibold mb-4">
                        Why Choose Us
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-surface-900 mb-4">
                        Benefits of Working{" "}
                        <span className="gradient-text">With Us</span>
                    </h2>
                    <p className="text-lg text-surface-600 max-w-2xl mx-auto">
                        We&apos;re committed to helping your business succeed online with
                        the right tools and support.
                    </p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {benefits.map((b, i) => (
                        <div
                            key={i}
                            className="group p-6 rounded-2xl bg-gradient-to-br from-surface-50 to-white border border-surface-100 hover:border-primary-200 hover:shadow-xl hover:shadow-primary-500/5 transition-all duration-300 hover:-translate-y-1"
                        >
                            <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                                {b.icon}
                            </div>
                            <h3 className="text-lg font-bold text-surface-900 mb-2">
                                {b.title}
                            </h3>
                            <p className="text-surface-600 text-sm leading-relaxed">
                                {b.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
