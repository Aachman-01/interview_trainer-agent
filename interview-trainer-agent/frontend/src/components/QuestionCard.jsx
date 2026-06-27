import AnswerBlock from "./AnswerBlock";

const QuestionCard = ({ item, index }) => {
  const handleCopy = async () => {
    const text = `Question: ${item.question}\nAnswer: ${item.answer}`;
    await navigator.clipboard.writeText(text);
  };

  return (
    <article className="question-card">
      <div className="question-head">
        <h3>Question {index + 1}</h3>
        <button className="copy-btn" onClick={handleCopy}>
          Copy
        </button>
      </div>
      <p className="question">{item.question}</p>
      <AnswerBlock answer={item.answer} />
    </article>
  );
};

export default QuestionCard;