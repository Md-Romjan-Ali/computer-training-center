import {
    ArrowRight,
    BriefcaseBusiness,
    Cpu,
    Monitor,
    ScreenShare,
} from "lucide-react";

const courses = [
    {
        title: "Diploma in Computer Science & Technology",
        badge: "Core Program",
        desc: "Covers computer fundamentals, software applications, internet use, digital systems, and problem-solving techniques.",
        icon: ScreenShare,
        color: "from-blue-500 to-cyan-500",
    },
    {
        title: "Certificate in Computer Office Application",
        badge: "Office Skills",
        desc: "Learn MS Word, Excel, PowerPoint, email handling, formatting, reporting, and office productivity tools.",
        icon: Monitor,
        color: "from-violet-500 to-fuchsia-500",
    },
    {
        title: "Troubleshooting in Computer Hardware",
        badge: "Hands-on",
        desc: "Understand hardware components, repair procedures, diagnosis, maintenance, and system troubleshooting.",
        icon: Cpu,
        color: "from-amber-500 to-orange-500",
    },
    {
        title: "Computer Fundamentals & Digital Literacy",
        badge: "Beginner",
        desc: "Perfect for learners who want a solid foundation in typing, operating systems, internet skills, and digital communication.",
        icon: BriefcaseBusiness,
        color: "from-emerald-500 to-teal-500",
    },
];

export default function CourseGrid() {
    return (
        <section className="bg-slate-50 py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">Training programs</p>
                        <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
                            Computer courses designed for real-world skills
                        </h2>
                    </div>
                    <a href="#contact" className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700">
                        Enroll now
                        <ArrowRight className="h-4 w-4" />
                    </a>
                </div>

                <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                    {courses.map(({ title, badge, desc, icon: Icon, color }) => (
                        <div key={title} className="group rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                            <div className={`inline-flex rounded-2xl bg-gradient-to-br ${color} p-3 text-white shadow-lg`}>
                                <Icon className="h-6 w-6" />
                            </div>
                            <div className="mt-4 flex items-center justify-between gap-3">
                                <h3 className="text-xl font-bold text-slate-900">{title}</h3>
                                <span className="rounded-full bg-blue-50 px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-blue-700">
                                    {badge}
                                </span>
                            </div>
                            <p className="mt-3 text-sm leading-6 text-slate-600">{desc}</p>
                            <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-700">
                                Learn more
                                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
