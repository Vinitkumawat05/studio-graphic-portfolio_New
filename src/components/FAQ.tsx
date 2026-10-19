
import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { motion } from 'motion/react';

interface FAQItem {
  question: string;
  answer: string;
  image: string;
}

const faqData: FAQItem[] = [
  {
    question: 'What do you actually do?',
    answer: 'We design brands, websites, and digital experiences that make people stop and pay attention. From identity systems to full-scale web platforms — if it needs strategy and creativity behind it, that\'s our space.',
    image: '/images/vision-to-momentu-01.jpg'
  },
  {
    question: 'How long does a project take?',
    answer: 'A brand identity? Around 3–5 weeks. A full web design project? 6–10 weeks. Every project gets a clear roadmap upfront — no guesswork, no surprises. Just a timeline you can count on.',
    image: '/images/LUM%C3%89A_Logo-01.jpg'
  },
  {
    question: 'How much does it cost?',
    answer: 'Every project is scoped individually — because cookie-cutter pricing doesn\'t fit custom work. Reach out, tell us what you\'re building, and we\'ll give you a transparent breakdown. No hidden fees. Ever.',
    image: '/images/Oceanic%20Contra-01.jpg'
  },
  {
    question: 'Do you work with people outside my country?',
    answer: 'Absolutely. We\'re built to work globally — fully remote, time-zone flexible. If you\'ve got the vision, we\'ve got the reach.',
    image: '/images/Truefram-01.jpg'
  },
  {
    question: 'Why choose you over anyone else?',
    answer: 'Because we don\'t just make things look good. We make them work. Every project starts with strategy, not guesswork. Your brand isn\'t a side project here — it\'s the only project that matters.',
    image: '/images/Arvino_spaces-01.jpg'
  }
];

const DEFAULT_IMAGE = '/images/vision-to-momentu-01.jpg';

const FAQRow: React.FC<{
  item: FAQItem;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}> = ({ item, index, isOpen, onToggle }) => {
  return (
    <motion.button
      type="button"
      aria-expanded={isOpen}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.9,
        delay: index * 0.08,
        ease: [0.16, 1, 0.3, 1]
      }}
      className={`group overflow-hidden border-b border-white/10 text-left transition-all duration-500 ease-out last:border-0 lg:rounded-[24px] lg:border ${
        isOpen
          ? 'w-full bg-white/[0.03] lg:bg-[#3a3a3a] lg:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.04)]'
          : 'w-full bg-transparent hover:bg-white/[0.01] lg:bg-[#2f2f2f] lg:hover:bg-[#373737]'
      }`}
      onClick={onToggle}
    >
      <div className="flex items-start justify-between gap-6 px-0 py-10 transition-all lg:items-center lg:gap-4 lg:px-6 lg:py-[15px]">
        <div className="flex w-full items-start gap-8 lg:items-center lg:justify-between lg:gap-4">
          <span className={`mt-2 flex-shrink-0 text-3xl tracking-[0px] transition-colors duration-500 lg:hidden ${isOpen ? 'text-[#ECE8DF]' : 'text-white/20 group-hover:text-white/50'}`}>
            0{index + 1}
          </span>
          <h3
            className={`flex flex-1 items-center text-[25px] font-normal leading-[30px] tracking-[-1px] transition-colors duration-500 lg:text-[22px] lg:font-medium lg:leading-tight lg:tracking-[-0.04em] ${
              isOpen ? 'text-white' : 'text-white/80'
            }`}
          >
            {item.question}
          </h3>

          <div
            className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-white/5 text-white/20 transition-all duration-500 lg:h-8 lg:w-8 lg:border lg:border-white/10 lg:bg-transparent lg:text-white/70 ${
              isOpen ? 'rotate-180 bg-[#ECE8DF] text-black lg:rotate-0 lg:bg-transparent lg:text-white/70' : 'opacity-100 group-hover:text-white'
            }`}
          >
            {!isOpen && <Plus className="h-4 w-4" />}
          </div>
        </div>
      </div>

      <motion.div
        initial={false}
        animate={{
          height: isOpen ? 'auto' : 0,
          opacity: isOpen ? 1 : 0,
          scaleY: isOpen ? 1 : 0.82
        }}
        transition={{ type: 'spring', stiffness: 280, damping: 24, mass: 0.8 }}
        style={{ transformOrigin: 'bottom center' }}
        className="overflow-hidden"
      >
        <div className="rounded-[20px] pb-0 pl-[72px] pr-0 pt-5 lg:px-6 lg:py-[12px]">
          <p className="max-w-2xl text-[16px] leading-6 text-white/70 lg:text-[16px] lg:leading-7">
            {item.answer}
          </p>
        </div>
      </motion.div>
    </motion.button>
  );
};

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenIndex((currentIndex) => (currentIndex === index ? null : index));
  };

  const activeItem = openIndex !== null ? faqData[openIndex] : null;

  return (
    <section id="faq" className="relative scroll-mt-16 pt-0 pb-0 lg:pt-40 lg:pb-28 lg:scroll-mt-20">
      <div className="mb-12 lg:mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <p className="mb-2 text-[17px] font-black tracking-[0px] text-white/40">Questions?</p>
          <h2 className="text-[45px] font-normal leading-[45px] tracking-[-1px] md:text-[80px] md:leading-none">
            We\'ve got answers<span className="text-white/20">.</span>
          </h2>
        </motion.div>
      </div>

      <div className="mx-auto max-w-[1400px] lg:rounded-[28px] lg:border lg:border-white/10 lg:bg-[#201f1e] lg:p-0">
        <div className="grid gap-0 lg:grid-cols-[1.18fr_0.82fr] lg:items-stretch lg:min-h-[660px]">
          <div className="flex h-full flex-col gap-0 rounded-[24px] bg-transparent px-0 pt-0 pb-0 lg:gap-4 lg:px-[130px] lg:pb-5 lg:pl-[130px] lg:pr-[130px] lg:pt-[90px]">
            {faqData.map((item, index) => (
              <FAQRow
                key={index}
                index={index}
                item={item}
                isOpen={openIndex === index}
                onToggle={() => toggleFaq(index)}
              />
            ))}
          </div>

          <div className="relative hidden h-full min-h-[420px] overflow-hidden rounded-[24px] border border-white/10 bg-[#2C2C2C] lg:block lg:min-h-[660px] lg:ml-0 lg:mt-0 lg:mr-0 lg:mb-0 lg:rounded-r-[24px] lg:rounded-l-none">
            {activeItem && (
              <button
                type="button"
                onClick={() => setOpenIndex(null)}
                className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/20 text-white/80 backdrop-blur-sm transition-colors hover:bg-black/35 hover:text-white"
                aria-label="Close question"
              >
                <X className="h-4 w-4" />
              </button>
            )}

            <img
              src={activeItem ? activeItem.image : DEFAULT_IMAGE}
              alt={activeItem ? activeItem.question : 'Default FAQ image'}
              className="h-full w-full object-cover object-center"
            />

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/25 via-transparent to-black/10" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
