import { Award, BookOpenText, Users } from "lucide-react";

const features = [
    {
        icon: BookOpenText,
        title: "Practical Lab Training",
        text: "Every course includes hands-on computer practice, live demonstrations, and guided lab sessions for real confidence.",
    },
    {
        icon: Users,
        title: "Experienced Trainers",
        text: "Learn from qualified instructors who focus on clear explanations, supportive coaching, and real computer skills.",
    },
    {
        icon: Award,
        title: "Career-Focused Learning",
        text: "Prepare for office jobs, computer support roles, and practical ICT work with relevant, job-oriented training.",
    },
];

export default function FeatureHighlights() {
    return (
        <section id="courses" className="bg-white py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">Why choose us</p>
                    <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
                        Computer education built for skill, confidence, and career growth
                    </h2>
                </div>

                <div className="mt-12 grid gap-6 md:grid-cols-3">
                    {features.map(({ icon: Icon, title, text }) => (
                        <div
                            key={title}
                            className="rounded-3xl border border-slate-200 bg-slate-50 p-7 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
                        >
                            <div className="inline-flex rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 p-3 text-white shadow-lg shadow-blue-500/20">
                                <Icon className="h-6 w-6" />
                            </div>
                            <h3 className="mt-5 text-xl font-bold text-slate-900">{title}</h3>
                            <p className="mt-3 text-base leading-7 text-slate-600">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
