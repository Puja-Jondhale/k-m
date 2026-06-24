import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import "./FAQs.css";

const faqData = [
  {
    question:
      "How much do I need to invest to open a Kidzee Pre-school franchise?",
    answer:
      "To establish a Kidzee Pre-school franchise, the required investment typically ranges between INR 14–15 Lakhs (T&C apply).",
  },
  {
    question:
      "Will Kidzee help me in setting up the infrastructure and ensuring a safe, child-friendly environment?",
    answer:
      "Yes, Kidzee provides comprehensive support in setting up your Pre-school including ambience manual, infrastructure guidance and safety standards.",
  },
  {
    question:
      "Can Kidzee assist with creating the right ambiance?",
    answer:
      "Yes. Kidzee provides ambience guidelines, classroom setup recommendations and branding standards.",
  },
  {
    question:
      "Where can I source the necessary equipment, books, toys, and other materials required for my Pre-school?",
    answer:
      "Kidzee assists in procuring books, toys, furniture, learning kits and educational resources.",
  },
  {
    question:
      "I am new to running a Pre-school franchise. How will I manage the day-to-day operations?",
    answer:
      "Kidzee provides training programs, SOP manuals and operational support to ensure smooth management.",
  },
  {
    question:
      "How do I determine if a location is suitable for opening a Kidzee Pre-school franchise?",
    answer:
      "Our team helps evaluate demographics, accessibility, demand and locality suitability.",
  },
  {
    question:
      "How many staff members and other personnel will I need to run a Kidzee Pre-school?",
    answer:
      "Staffing requirements depend on center size and enrollment. Our team will guide you accordingly.",
  },
];

const FAQs = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq-section">
      <div className="faq-container">

        <h2 className="faq-title">FAQs</h2>

        {faqData.map((item, index) => (
          <div className="faq-item" key={index}>

            <div
              className="faq-question"
              onClick={() => toggleFAQ(index)}
            >
              <span>{item.question}</span>

              {activeIndex === index ? (
                <ChevronUp size={24} />
              ) : (
                <ChevronDown size={24} />
              )}
            </div>

            {activeIndex === index && (
              <div className="faq-answer">
                <p>{item.answer}</p>
              </div>
            )}

          </div>
        ))}

      </div>
    </section>
  );
};

export default FAQs;