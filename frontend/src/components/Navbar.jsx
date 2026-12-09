const navigationItems = [
  { id: "home", label: "Home", icon: "/assets/icon-nav-home.svg" },
  { id: "movies", label: "Movies", icon: "/assets/icon-nav-movies.svg" },
  { id: "tv", label: "TV Series", icon: "/assets/icon-nav-tv-series.svg" },
  { id: "bookmarks", label: "Bookmarked", icon: "/assets/icon-nav-bookmark.svg" },
];

function Navbar({ activeSection, onNavigate }) {
  return (
    <nav
      aria-label="Main navigation"
      className="fixed inset-x-0 top-0 z-20 flex h-14 items-center justify-between bg-semi-dark-blue px-5 lg:inset-x-auto lg:bottom-5 lg:left-5 lg:top-5 lg:h-auto lg:w-16 lg:flex-col lg:justify-start lg:rounded-2xl lg:px-0 lg:py-6"
    >
      <button
        type="button"
        onClick={() => onNavigate("home")}
        aria-label="Entertainment home"
        className="flex items-center"
      >
        <img
          src="/assets/logo.svg"
          alt=""
          aria-hidden="true"
          width="28"
          height="23"
          className="h-[22px] w-[27px]"
        />
      </button>

      <div className="flex items-center gap-6 lg:mt-12 lg:flex-col lg:gap-7">
        {navigationItems.map((item) => {
          const isActive = activeSection === item.id;

          return (
            <button
              key={item.id}
              type="button"
              aria-label={item.label}
              aria-pressed={isActive}
              onClick={() => onNavigate(item.id)}
              className="group relative flex h-7 w-7 items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white lg:h-5 lg:w-5"
            >
              <span
                aria-hidden="true"
                className={`h-[18px] w-[18px] bg-greyish-blue cursor-pointer transition-colors group-hover:bg-red group-focus-visible:bg-red ${isActive ? "bg-white" : ""}`}
                style={{
                  maskImage: `url("${item.icon}")`,
                  WebkitMaskImage: `url("${item.icon}")`,
                  maskRepeat: "no-repeat",
                  WebkitMaskRepeat: "no-repeat",
                  maskPosition: "center",
                  WebkitMaskPosition: "center",
                  maskSize: "contain",
                  WebkitMaskSize: "contain",
                }}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-full z-30 mt-2 -translate-x-1/2 whitespace-nowrap rounded bg-semi-dark-blue px-3 py-1.5 text-xs font-medium text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 lg:left-full lg:top-1/2 lg:ml-3 lg:mt-0 lg:-translate-y-1/2 lg:translate-x-0"
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>

      <img
        src="/assets/image-avatar.png"
        alt="Your profile"
        width="32"
        height="32"
        className="h-7 w-7 rounded-full border border-white lg:mt-auto lg:h-8 lg:w-8"
      />
    </nav>
  );
}

export default Navbar;
