export default function Hero() {
  return (
    <section className="w-full">
      {/* Desktop / Tablet */}
      <div
        className="relative hidden lg:block h-[420px] lg:min-h-[700px] bg-cover bg-center"
        style={{ backgroundImage: `url(/assets/hero.jpg)` }}
      >
        <div className="absolute bottom-10 left-8 md:left-16">
          <div className="w-full max-w-xl md:max-w-2xl text-white px-6 md:px-10 py-6 md:py-8 shadow-lg 
                          bg-gradient-to-r from-interstellar to-analogous2 rounded-md">
            <h2 className="font-inter text-2xl md:text-4xl lg:text-[44px] font-bold leading-snug">
              We crush your competitors, goals, and sales records — without the B.S.
            </h2>
            <a
              href="#"
              className="mt-4 inline-block rounded bg-secondary py-3 px-6 font-inter text-sm md:text-base font-medium text-white hover:bg-secondary/90 transition-colors"
            >
              Get free consultation
            </a>
          </div>
        </div>
      </div>

      {/* Mobile */}
      <div className="lg:hidden flex flex-col">
        <img
          src="/assets/hero.jpg"
          alt="Marketing hero"
          className="block w-full h-64 sm:h-80 object-cover"
        />
        <div className="px-5 py-6 bg-gradient-to-r from-interstellar/95 to-analogous2/70 text-white shadow-lg">
          <h2 className="font-inter text-xl sm:text-2xl font-bold leading-snug">
            We crush your competitors, goals, and sales records — without the B.S.
          </h2>
          <a
            href="#"
            className="mt-4 inline-block rounded bg-secondary py-3 px-6 font-inter text-sm sm:text-base font-medium text-white hover:bg-secondary/90 transition-colors"
          >
            Get free consultation
          </a>
        </div>
      </div>
    </section>
  );
}
