export default function Home() {
  return (
    <main className="relative bg-[#003138] overflow-hidden">
      {/* Nav */}
      <nav className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between
        h-[72px] px-6
        lg:h-[100px] lg:pl-16 lg:pr-[69px]">
        <img
          src="/pureEHS-logo.svg"
          alt="PureEHS"
          className="h-9 w-auto lg:h-[46px] lg:w-[248px]"
        />
        <button
          className="flex flex-col justify-center gap-[7px] size-8 cursor-pointer"
          aria-label="Open menu"
        >
          <span className="block h-0.5 w-[26px] rounded-full bg-white" />
          <span className="block h-0.5 w-[26px] rounded-full bg-white" />
          <span className="block h-0.5 w-[26px] rounded-full bg-white" />
        </button>
      </nav>

      {/* Orange quarter-circle + hero photo
          Mobile: 340px at bottom-right corner
          Desktop: 708px at top-right (matches Figma) */}
      <div className="absolute right-0
        bottom-0 size-[340px]
        lg:bottom-auto lg:top-[94px] lg:size-[708px]">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex-none rotate-90 size-full">
            <img
              src="/orange-circle.svg"
              alt=""
              aria-hidden="true"
              className="size-full"
            />
          </div>
        </div>
        {/* Photo frame — mobile values are 340/708 ≈ 0.48× desktop */}
        <div
          className="absolute overflow-hidden
            left-[101px] top-[101px] w-[239px] h-[238px]
            lg:left-[210px] lg:top-[211px] lg:w-[498px] lg:h-[497px]"
        >
          <img
            src="/hero-photo.png"
            alt="Safety professional wearing hard hat and safety glasses"
            className="absolute max-w-none"
            style={{
              left: "-107.03%",
              top: "-12.58%",
              width: "214.06%",
              height: "143.17%",
            }}
          />
        </div>
      </div>

      {/* Hero headline
          Mobile: fills viewport height, text pinned near top below nav
          Desktop: flex-centered in 802px section */}
      <div className="relative z-10 flex
        h-svh items-start pt-[90px] px-6
        lg:h-auto lg:items-center lg:min-h-[802px] lg:pt-[76px] lg:pb-[198px] lg:px-[72px]">
        <h1 className="font-sans font-normal text-white
          text-[32px] leading-[42px]
          md:text-[44px] md:leading-[54px]
          lg:text-[68px] lg:leading-[76px] lg:w-[678px]">
          A new chapter for{" "}
          <br className="hidden lg:block" />
          the trusted employee health and safety solutions you rely on.
        </h1>
      </div>
    </main>
  );
}
