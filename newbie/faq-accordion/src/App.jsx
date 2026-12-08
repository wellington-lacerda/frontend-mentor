 import iconStar from "/assets/images/icon-star.svg";
import QuestionCard from "./QuestionCard";

function App() {
  return (
    <main
      className="
        w-full max-w-[37.5rem] bg-white rounded-2xl text-purple-950
        p-6 sm:p-10 shadow-[0_32px_56px_rgba(80,0,118,0.1)]
      "
    >
      <div className="flex items-center gap-6 mb-2 sm:mb-4">
        <img
          src={iconStar}
          alt=""
          aria-hidden="true"
          className="w-6 h-6 sm:w-10 sm:h-10"
        />
        <h1 className="text-[2rem] sm:text-[3.5rem] font-bold leading-none tracking-tight">
          FAQs
        </h1>
      </div>

      <QuestionCard />
    </main>
  );
}

export default App;
