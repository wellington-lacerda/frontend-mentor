import { useState } from "react";
import iconPlus from "/assets/images/icon-plus.svg";
import iconMinus from "/assets/images/icon-minus.svg";

const questionText = [
  {
    question: "What is Frontend Mentor, and how will it help me?",
    reponse:
      "Frontend Mentor offers realistic coding challenges to help developers improve their frontend coding skills with projects in HTML, CSS, and JavaScript. It's suitable for all levels and ideal for portfolio building.",
  },
  {
    question: "Is Frontend Mentor free?",
    reponse:
      "Yes, Frontend Mentor offers both free and premium coding challenges, with the free option providing access to a range of projects suitable for all skill levels.",
  },
  {
    question: "Can I use Frontend Mentor projects in my portfolio?",
    reponse:
      "Yes, you can use projects completed on Frontend Mentor in your portfolio. It's an excellent way to showcase your skills to potential employers!",
  },
  {
    question: "How can I get help if I'm stuck on a challenge?",
    reponse:
      "The best place to get help is inside Frontend Mentor's Discord community. There's a help channel where you can ask questions and seek support from other community members.",
  },
];

function QuestionItem({ txt, isOpenInicial }) {
  const [active, setActive] = useState(isOpenInicial);

  return (
    <article className="border-b border-purple-100 py-5 sm:py-6 last:border-b-0 last:pb-0">
      <button
        type="button"
        aria-expanded={active}
        onClick={() => setActive(!active)}
        className="
          w-full flex items-center justify-between gap-6 text-left
          cursor-pointer group
        "
      >
        <h2 className="font-semibold text-[1rem] sm:text-[1.125rem] leading-snug text-purple-950 transition-colors group-hover:text-[#AD28EB]">
          {txt.question}
        </h2>
        <img
          src={active ? iconMinus : iconPlus}
          alt=""
          aria-hidden="true"
          className="w-[30px] h-[30px] shrink-0"
        />
      </button>

      <div
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${
          active ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <p className="pt-4 sm:pt-6 text-[0.875rem] sm:text-[1rem] leading-relaxed text-[#8B6990]">
            {txt.reponse}
          </p>
        </div>
      </div>
    </article>
  );
}

function QuestionCard() {
  return (
    <section>
      {questionText.map((txt, index) => (
        <QuestionItem
          key={txt.question}
          txt={txt}
          isOpenInicial={index === 0}
        />
      ))}
    </section>
  );
}

export default QuestionCard;
