import FAQSection from "../components/home/FAQSection";
import Hero from "../components/home/Hero";

export default function Home() {
  return (
    <>
      <Hero />

      {/* Section 1 */}
      <div className="w-full">
        <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-20 py-10 md:py-14">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            {/* Image always first on mobile, stays left on md+ */}
            <div className="flex-1 flex items-center justify-center">
              <img
                src="/assets/desktop.png"
                alt="desktop"
                className="w-full max-h-72 sm:max-h-96 object-contain"
              />
            </div>

            {/* Content */}
            <div className="flex-1 flex flex-col items-start justify-center gap-5 px-1 md:px-8">
              <h2 className="font-inter text-primary text-2xl md:text-3xl font-bold text-gray-900">
                Web &amp; Mobile App Development
              </h2>
              <p className="font-lato text-base text-gray-700 leading-relaxed">
                Your web and mobile Apps are pieces of the puzzle to grow your business.
                We use frameworks which tailor content and engagement methods to respond
                to different intents shown by your potential customers who interact with
                your business online.
              </p>
              <a
                href="#"
                className="mt-1 inline-block rounded bg-secondary py-3 px-5 font-inter text-sm md:text-base font-medium text-white hover:bg-secondary/90 transition-colors"
              >
                LEARN MORE
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Section 2 */}
      <div className="w-full">
        <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-20 py-10 md:py-14">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:flex-row-reverse">
            {/* Image always first on mobile, stays right on md+ */}
            <div className="flex-1 flex items-center justify-center">
              <img
                src="/assets/search.png"
                alt="search"
                className="w-full max-h-72 sm:max-h-96 object-contain"
              />
            </div>

            {/* Content */}
            <div className="flex-1 flex flex-col items-start justify-center gap-5 px-1 md:px-8 md:pr-10">
              <h2 className="font-inter text-primary text-2xl md:text-3xl font-bold text-gray-900">
                Digital Strategy Consulting
              </h2>
              <p className="font-lato text-base text-gray-700 leading-relaxed">
                Your digital strategy should complement the overall marketing strategy of
                the company. In online marketing, each component will never work in
                isolation and every business needs a different mix. We provide a clear
                concept and strategic overview to find the most efficient model for your
                business.
              </p>
              <a
                href="#"
                className="mt-1 inline-block rounded bg-secondary py-3 px-5 font-inter text-sm md:text-base font-medium text-white hover:bg-secondary/90 transition-colors"
              >
                LEARN MORE
              </a>
            </div>
          </div>
        </div>
      </div>



      <div className="flex items-center justify-center w-full my-[80px]">
        <FAQSection />
      </div>

    </>
  )
}