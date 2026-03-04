"use client";

const problems = [
    {
        icon: (
            <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
            </svg>
        ),
        title: "No Website Presence",
        description: "Most local businesses don't have a website and miss out on customers searching online every day.",
        color: "from-red-500 to-rose-500",
        bgColor: "bg-red-50",
        iconColor: "text-red-500",
    },
    {
        icon: (
            <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
            </svg>
        ),
        title: "Only WhatsApp & Instagram",
        description: "Relying solely on social media limits professionalism and makes it hard to showcase all services.",
        color: "from-amber-500 to-orange-500",
        bgColor: "bg-amber-50",
        iconColor: "text-amber-500",
    },
    {
        icon: (
            <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
            </svg>
        ),
        title: "No Online Booking",
        description: "Customers can't book appointments or place orders online, leading to missed business opportunities.",
        color: "from-blue-500 to-indigo-500",
        bgColor: "bg-blue-50",
        iconColor: "text-blue-500",
    },
    {
        icon: (
            <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
            </svg>
        ),
        title: "Invisible on Google",
        description: "Without a website, businesses are invisible to the majority of customers searching for services nearby.",
        color: "from-purple-500 to-violet-500",
        bgColor: "bg-purple-50",
        iconColor: "text-purple-500",
    },
];

export default function Problem() {
    return (
        <section id="problem" className="section-padding bg-white relative overflow-hidden">
            {/* Subtle background decoration */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary-200 to-transparent" />

            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <span className="inline-block px-4 py-1.5 rounded-full bg-red-50 text-red-600 text-sm font-semibold mb-4">
                        The Problem
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-surface-900 mb-4">
                        Local Businesses Are{" "}
                        <span className="text-red-500">Falling Behind</span>
                    </h2>
                    <p className="text-lg text-surface-600 max-w-2xl mx-auto">
                        In today&apos;s digital world, not having an online presence means
                        losing customers to competitors every single day.
                    </p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {problems.map((problem, index) => (
                        <div
                            key={index}
                            className="group relative p-6 rounded-2xl bg-white border border-surface-100 hover:border-surface-200 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                        >
                            <div className={`w-14 h-14 rounded-2xl ${problem.bgColor} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                                <div className={problem.iconColor}>{problem.icon}</div>
                            </div>
                            <h3 className="text-lg font-bold text-surface-900 mb-2">
                                {problem.title}
                            </h3>
                            <p className="text-surface-600 text-sm leading-relaxed">
                                {problem.description}
                            </p>
                            {/* Bottom accent line */}
                            <div className={`absolute bottom-0 left-6 right-6 h-0.5 bg-gradient-to-r ${problem.color} rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
