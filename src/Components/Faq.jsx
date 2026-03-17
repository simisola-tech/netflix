import React from "react";
import "./Css/Faq.css";
import { FaPlus } from "react-icons/fa6";

const Faq = () => {
  const question = [
    {
      id: 1,
      text: "What is Netflix",
      icons: <FaPlus />,
    },
    {
      id: 2,
      text: "How much does Netflix cost?",
      icons: <FaPlus />,
    },
    {
      id: 3,
      text: "Where can i watch?",
      icons: <FaPlus />,
    },
    {
      id: 4,
      text: "How do i cancel?",
      icons: <FaPlus />,
    },
    {
      id: 5,
      text: "What can I watch On Netflix",
      icons: <FaPlus />,
    },
    {
      id: 6,
      text: "is Netflix good for kids",
      icons: <FaPlus />,
    },
  ];
  return (
    <div className="faqContainer">
      <div className="faqHolder">
        <div className="faqText">
          <h2>Frequently Asked Questions</h2>
        </div>
        <div className="faqWrapper">
          {question.map((item) => (
            <div className="TextCard" key={item.id}>
              <h2>{item.text}</h2>
             <p> {item.icons}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Faq;
