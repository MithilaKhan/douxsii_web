"use client";

import React, { useState } from "react";
import { Pill } from "../ui/Pill";
import { SectionTitle } from "../ui/SectionTitle";
import { FAQItem } from "../ui/FAQItem";
import { Button } from "../ui/Button";

import { ChevronDown, ChevronUp } from "lucide-react";

// FAQ array configuration data - keeps content separate and easy to edit
const FAQ_DATA = [
  {
    question: "How do I become a vendor on Doxie?",
    answer: "To register, click the 'Become a Vendor' button, fill out the business credentials application form, and submit your local trade license documents.",
  },
  {
    question: "What types of products can I sell on Doxie?",
    answer: "You can list premium products such as fresh luxury flowers, designer perfumes, organic chocolates, and custom-made premium gifts.",
  },
  {
    question: "What are the commission rates?",
    answer: "We charge a competitive transaction fee on successful orders depending on your product category. Detailed rates are visible in your vendor dashboard.",
  },
  {
    question: "How does the payment and wallet system work?",
    answer: "Earnings go directly to your secure vendor wallet upon successful delivery. Withdrawals are processed instantly without any hidden fees.",
  },
  {
    question: "Is delivery included in the platform?",
    answer: "Yes, we offer an integrated logistics system with professional delivery partners to handle delicate luxury items safely.",
  },
  {
    question: "How does the sponsored advertisement system work?",
    answer: "Boost product visibility by creating target ads that appear on the homepage, search results, or featured layout categories.",
  },
  {
    question: "Can I manage multiple product categories?",
    answer: "Yes! Your central vendor dashboard allows listing items across multiple categories (e.g. flowers, gifts, chocolates) simultaneously.",
  },
  {
    question: "Is Doxie available in languages other than English?",
    answer: "Doxie is fully localized to support both Arabic and English, allowing you to easily target diverse customer demographics.",
  },
  {
    question: "What documents do I need to register as a vendor?",
    answer: "You will need a valid trade license, proof of identity/residency, bank account details for payments, and corporate branding info.",
  },
  {
    question: "How long does it take to get my first order?",
    answer: "Most certified vendors receive their initial orders within 24 to 48 hours of going live, depending on inventory appeal and marketing campaigns.",
  },
];

export const FAQSection: React.FC = () => {
  const [showAll, setShowAll] = useState(false);

  const displayedFAQs = showAll ? FAQ_DATA : FAQ_DATA.slice(0, 5);

  return (
    <section id="faq" className="w-full max-w-4xl mx-auto py-12 px-6 flex flex-col items-center z-10 relative">
      <Pill>Frequently Asked Questions</Pill>
      <SectionTitle
        text="Everything You"
        highlightText="Need to Know"
        highlightColor="text-[#FF7A75]"
        className="mb-16 text-center select-none text-[32px] sm:text-[46px]"
      />

      {/* Accordion List wrapper */}
      <div className="flex flex-col gap-4 w-full">
        {displayedFAQs.map((item, idx) => (
          <FAQItem
            key={idx}
            question={item.question}
            answer={item.answer}
            idx={idx}
          />
        ))}
      </div>

      {/* Show All / See Less Toggle Button */}
      <div className="mt-8 flex justify-center w-full animate-fade-in">
        <Button
          variant="outline"
          onClick={() => setShowAll(!showAll)}
          className="border-[#63000e] text-[#63000e] transition-all duration-300 px-6 rounded-full text-xs font-sans tracking-wide flex items-center gap-1.5"
        >
          {showAll ? (
            <>
              See Less <ChevronUp size={14} />
            </>
          ) : (
            <>
              See All Questions <ChevronDown size={14} />
            </>
          )}
        </Button>
      </div>
    </section>
  );
};
export default FAQSection;
