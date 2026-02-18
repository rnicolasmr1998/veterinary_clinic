import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQ_DATA } from "../../data/faq";

export default function Faq() {
    const [activeIndex, setActiveIndex] = useState(null);

    const toggleFAQ = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <section className="py-20 bg-gradient-to-b from-primary-900 via-primary-900 to-primary-800">
            <div className="max-w-3xl mx-auto px-6">

                {/* Header */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        Preguntas frecuentes
                    </h2>
                    <p className="text-primary-200 text-lg max-w-xl mx-auto leading-relaxed">
                        Resolvemos las dudas más comunes sobre la atención veterinaria
                        y el cuidado integral de tu mascota.
                    </p>
                </div>

                {/* FAQ List */}
                <div className="flex flex-col gap-6">
                    {FAQ_DATA.map((item, index) => {
                        const isActive = activeIndex === index;

                        return (
                            <div
                                key={index}
                                className="
                  rounded-2xl overflow-hidden
                  bg-primary-800/90
                  backdrop-blur
                  shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08),0_20px_40px_rgba(0,0,0,0.35)]
                  transition-all
                "
                            >
                                {/* Question */}
                                <button
                                    onClick={() => toggleFAQ(index)}
                                    className="
                    w-full px-6 py-5
                    flex items-center justify-between
                    text-left
                    text-white text-lg font-medium
                    hover:text-secondary-400
                    transition-colors
                  "
                                >
                                    <span>{item.question}</span>

                                    <ChevronDown
                                        className={`
                      transition-transform duration-300
                      ${isActive
                                                ? "rotate-180 text-secondary-500"
                                                : "text-primary-200"}
                    `}
                                    />
                                </button>

                                {/* Answer */}
                                <div
                                    className={`
                    grid transition-all duration-300 ease-in-out
                    ${isActive
                                            ? "grid-rows-[1fr] opacity-100"
                                            : "grid-rows-[0fr] opacity-0"}
                  `}
                                >
                                    <div className="overflow-hidden">
                                        <p className="px-6 pb-6 text-primary-100 leading-relaxed">
                                            {item.answer}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
