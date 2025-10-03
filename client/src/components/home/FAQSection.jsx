import { useState } from "react";

const faqs = [
  {
    q: "Lorem ipsum dolor sit amet consectetur. Leo at sit eu libero?",
    a: "Lorem ipsum dolor sit amet consectetur. Faucibus commodo suscipit id ipsum. Elementum ultrices nulla faucibus odio est sed aliquam. Sapien massa morbi risus sagittis tortor integer."
  },
  {
    q: "Lorem ipsum dolor sit amet consectetur. Tortor scelerisque integer?",
    a: "Curabitur euismod, nibh at dignissim facilisis, tellus nisl dictum justo, vel fermentum nisl lacus a augue."
  },
  {
    q: "Lorem ipsum dolor sit amet consectetur. Faucibus scelerisque nunc?",
    a: "Phasellus viverra, justo id venenatis tincidunt, mi elit efficitur libero, non dapibus justo arcu id lorem."
  },
];

function Icon({ open }) {
  return (
    <span
      aria-hidden="true"
      className="ml-4 inline-flex h-6 w-6 items-center justify-center rounded"
    >
      <svg className="h-4 w-4" viewBox="0 0 16 16" fill="currentColor">
        <rect x="3" y="7.25" width="10" height="1.5" rx="0.75" />
        {!open && <rect x="7.25" y="3" width="1.5" height="10" rx="0.75" />}
      </svg>
    </span>
  );
}

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="w-full px-6 md:px-10">
      <div className="mx-auto max-w-3xl rounded-xl bg-white">

        <h2 className="font-inter text-2xl md:text-3xl font-bold text-primary text-center pt-6">
          Frequently asked questions
        </h2>

        <div className="mx-6 mt-6" />

        <ul className="divide-y divide-gray-100">
          {faqs.map((item, i) => {
            const isOpen = openIndex === i;
            const panelId = `faq-panel-${i}`;
            const btnId = `faq-button-${i}`;

            return (
              <li key={i} className= {`rounded-md ${isOpen ? "bg-primary/5" : "bg-gray-50" }`}>
                <button
                  id={btnId}
                  aria-controls={panelId}
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : i)}
                  className={`w-full text-left px-6 md:px-8 py-4 md:py-5 flex items-start justify-between transition-colors
                    ${isOpen ? "text-primary" : "text-gray-900 hover:bg-gray-50"}`}
                >
                  <span className="pr-6">
                    <span className="block font-inter text-base md:text-lg font-semibold">
                      {item.q}
                    </span>
                    <span
                      className={`mt-2 hidden md:block font-lato text-sm text-gray-600 ${
                        isOpen ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      {item.a}
                    </span>
                  </span>
                  <Icon open={isOpen} />
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  className={`px-6 md:px-8 pb-4 md:pb-5 text-sm font-lato text-gray-600 transition-[grid-template-rows,opacity] duration-300 ease-out
                    grid ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                >
                  <div className="overflow-hidden md:hidden">
                    {item.a}
                  </div>
                  <div className="overflow-hidden hidden md:block">{item.a}</div>
                </div>

                <div className="mx-6 mt-4" />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
