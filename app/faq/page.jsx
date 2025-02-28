'use client'
import { useState } from 'react';

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    { id: 1, question: 'What is Worter and how does it help with content management?', answer: 'Worter helps you organize, create, and manage your content efficiently through its powerful tools and integrations.' },
    { id: 2, question: 'How can I create and organize content using Worter?', answer: 'You can create and organize content by using Worter\'s intuitive interface and tools like tags, folders, and workflows.' },
    { id: 3, question: 'Does Worter support team collaboration?', answer: 'Yes, Worter allows teams to collaborate seamlessly with features like shared folders and real-time editing.' },
    { id: 4, question: 'Can I track the performance of my content with Worter?', answer: 'Absolutely! Worter provides analytics tools to track the performance and reach of your content.' },
    { id: 5, question: 'Is it possible to integrate Worter with other tools or platforms?', answer: 'Yes, Worter supports integrations with popular tools and platforms to streamline your workflow.' },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
      <div className="faqContainer">
        <h2 className="heading">Frequently Asked <span className="highlight">Questions</span></h2>
        <div className="faqList">
          {faqs.map((faq, index) => (
            <div key={faq.id} className="faqItem">
              <button className="faqButton" onClick={() => toggleFAQ(index)}>
                <div className="faqHeader">
                  <span className="faqNumber linear">{faq.id.toString().padStart(2, '0')}</span>
                  <span className="faqQuestion">{faq.question}</span>
                  <span className="faqToggle">{openIndex === index ? '-' : '+'}</span>
                </div>
              </button>
              {openIndex === index && <div className="faqAnswer">{faq.answer}</div>}
            </div>
          ))}
        </div>
      </div>
  );
};

export default FAQSection;
