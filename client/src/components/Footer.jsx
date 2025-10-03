export default function Footer() {
    return (
        <footer className="flex flex-col items-center justify-center bg-primary w-full pt-10 pb-5 px-6 md:px-20 gap-10">
            {/* Top section */}
            <div className="flex flex-col md:flex-row items-start justify-between w-full gap-10">
                {/* Left (logo + description) */}
                <div className="flex flex-col items-start gap-5 md:w-1/2">
                    <img
                        src="/assets/Logo.png"
                        alt="Logo"
                        className="max-h-[50px] inline-block"
                    />
                    <p className="max-w-[420px] font-lato font-normal text-base text-white leading-relaxed">
                        Your goal is our target. Not anything in between. We use online
                        marketing platforms and tools to achieve single objective – your
                        business results.
                    </p>
                </div>

                {/* Right (links) */}
                <div className="flex flex-col sm:flex-row items-start justify-between gap-10 md:w-1/2">
                    {/* Technologies */}
                    <div className="flex flex-col items-start gap-3">
                        <h3 className="font-inter font-semibold text-lg md:text-xl text-white">
                            Our Technologies
                        </h3>
                        <div className="flex flex-col gap-2">
                            <a
                                href="#"
                                className="font-inter font-medium text-sm text-white hover:underline"
                            >
                                ReactJS
                            </a>
                            <a
                                href="#"
                                className="font-inter font-medium text-sm text-white hover:underline"
                            >
                                Gatsby
                            </a>
                            <a
                                href="#"
                                className="font-inter font-medium text-sm text-white hover:underline"
                            >
                                NextJS
                            </a>
                            <a
                                href="#"
                                className="font-inter font-medium text-sm text-white hover:underline"
                            >
                                NodeJS
                            </a>
                        </div>
                    </div>

                    {/* Services */}
                    <div className="flex flex-col items-start gap-3">
                        <h3 className="font-inter font-semibold text-lg md:text-xl text-white">
                            Our Services
                        </h3>
                        <div className="flex flex-col gap-2">
                            <a
                                href="#"
                                className="font-inter font-medium text-sm text-white hover:underline"
                            >
                                Social Media Marketing
                            </a>
                            <a
                                href="#"
                                className="font-inter font-medium text-sm text-white hover:underline"
                            >
                                Web &amp; Mobile App Development
                            </a>
                            <a
                                href="#"
                                className="font-inter font-medium text-sm text-white hover:underline"
                            >
                                Data &amp; Analytics
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom section */}
            <div className="flex items-center justify-center border-t border-white w-full md:w-1/2 pt-[8px] ">
                <div className="text-white text-right font-inter font-medium text-[12px] md:text-[14px] pr-[16px] border-r border-white w-full">Privacy Policy</div>
                <div className="text-white text-left font-inter font-medium text-[12px] md:text-[14px] pl-[16px] w-full">Terms &amp; Conditions</div>
            </div>
        </footer>
    );
}
