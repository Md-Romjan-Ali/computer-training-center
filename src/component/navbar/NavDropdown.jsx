import { ChevronDown } from "lucide-react";

export default function NavDropdown({
    title,
    icon: Icon,
    items,
    activeTab,
    activeDropdown,
    onOpen,
    onClose,
    tabName,
}) {
    return (
        <div
            className="relative"
            onMouseEnter={() => onOpen(tabName)}
            onMouseLeave={onClose}
        >
            <button
                type="button"
                onClick={() => onOpen(tabName)}
                className={`flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-200 ${activeTab === tabName
                        ? "bg-blue-50 text-blue-600"
                        : "text-slate-700 hover:bg-slate-100 hover:text-blue-600"
                    }`}
            >
                <Icon className="h-4 w-4" />
                <span>{title}</span>
                <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${activeDropdown === tabName ? "rotate-180 text-blue-600" : "text-slate-400"
                        }`}
                />
            </button>

            {activeDropdown === tabName && (
                <div className="absolute left-0 top-full z-50 w-80 rounded-2xl border border-slate-200 bg-white p-3 pt-2 shadow-2xl sm:w-96">
                    <div className="mb-1 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                        {tabName === "courses" ? "জনপ্রিয় ট্রেনিং কোর্সসমূহ" : "কেন আমরা অনন্য?"}
                    </div>

                    <div className="space-y-1">
                        {items.map((item) => {
                            const ItemIcon = item.icon;

                            return (
                                <a
                                    key={item.name}
                                    href="#courses"
                                    className="flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-blue-50"
                                >
                                    <div className="rounded-lg bg-blue-100 p-2 text-blue-600">
                                        <ItemIcon className="h-4 w-4" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center justify-between gap-2">
                                            <span className="text-sm font-semibold text-slate-800">{item.name}</span>
                                            {item.badge ? (
                                                <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-700">
                                                    {item.badge}
                                                </span>
                                            ) : null}
                                        </div>
                                        <p className="mt-0.5 text-xs text-slate-500">{item.desc}</p>
                                    </div>
                                </a>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
}
