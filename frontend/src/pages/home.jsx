// import { useMemo, useState } from "react";
// import Navbar from "../components/Navbar.jsx";
// import SearchBar from "../components/SearchBar.jsx";
// import ShowCard from "../components/ShowCard.jsx";
// import TrendingCard from "../components/TrendingCard.jsx";
// import data from "../../data/data.json";

// const trendingMedia = data.filter((item) => item.isTrending);
// const recommendedMedia = data.filter((item) => !item.isTrending);

// function Home() {
//   const [activeSection, setActiveSection] = useState("home");
//   const [query, setQuery] = useState("");
//   const [bookmarkedTitles, setBookmarkedTitles] = useState(
//     () => new Set(data.filter((item) => item.isBookmarked === true).map((item) => item.title)),
//   );

//   const filteredMedia = useMemo(() => {
//     const searchTerm = query.trim().toLocaleLowerCase();
//     const sourceMedia =
//       activeSection === "home" && !searchTerm ? recommendedMedia : data;

//     return sourceMedia.filter((media) => {
//       const matchesSearch = !searchTerm || media.title.toLocaleLowerCase().includes(searchTerm);
//       const matchesSection =
//         activeSection === "home" ||
//         (activeSection === "movies" && media.category === "Movie") ||
//         (activeSection === "tv" && media.category === "TV Series") ||
//         (activeSection === "bookmarks" && bookmarkedTitles.has(media.title));

//       return matchesSearch && matchesSection;
//     });
//   }, [activeSection, bookmarkedTitles, query]);

//   function toggleBookmark(title) {
//     setBookmarkedTitles((current) => {
//       const next = new Set(current);
//       if (next.has(title)) {
//         next.delete(title);
//       } else {
//         next.add(title);
//       }
//       return next;
//     });
//   }

//   const showTrending = activeSection === "home" && !query.trim();
//   const sectionTitle = query.trim()
//     ? `Found ${filteredMedia.length} results for ‘${query.trim()}’`
//     : activeSection === "movies"
//       ? "Movies"
//       : activeSection === "tv"
//         ? "TV Series"
//         : activeSection === "bookmarks"
//           ? "Bookmarked"
//           : "Recommended for you";

//   return (
//     <div className="min-h-screen overflow-x-hidden bg-dark-blue">
//       <Navbar activeSection={activeSection} onNavigate={setActiveSection} />

//       <main className="w-full px-6 pb-10 pt-24 lg:pl-[140px] lg:pr-9 lg:pb-12 lg:pt-16">
//         <SearchBar value={query} onChange={setQuery} />

//         {showTrending && (
//           <section aria-labelledby="trending-heading" className="mt-6">
//             <h1
//               id="trending-heading"
//               className="text-[28px] font-light leading-10 tracking-[-0.5px] text-white lg:text-[32px]"
//             >
//               Trending
//             </h1>
//             <div className="hide-scrollbar -mr-6 mt-4 flex gap-4 overflow-x-auto pb-2 lg:-mr-9 lg:gap-6">
//               {trendingMedia.map((media) => (
//                 <TrendingCard
//                   key={media.title}
//                   media={media}
//                   isBookmarked={bookmarkedTitles.has(media.title)}
//                   onToggleBookmark={toggleBookmark}
//                 />
//               ))}
//             </div>
//           </section>
//         )}

//         <section
//           id="recommended"
//           aria-labelledby="media-heading"
//           className={showTrending ? "mt-6 lg:mt-6" : "mt-8"}
//         >
//           <h2
//             id="media-heading"
//             className="text-[28px] font-light leading-10 tracking-[-0.5px] text-white lg:text-[32px]"
//           >
//             {sectionTitle}
//           </h2>
//           {filteredMedia.length > 0 ? (
//             <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 sm:gap-x-6 lg:mt-6 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-6 xl:grid-cols-4">
//               {filteredMedia.map((media) => (
//                 <ShowCard
//                   key={media.title}
//                   media={media}
//                   isBookmarked={bookmarkedTitles.has(media.title)}
//                   onToggleBookmark={toggleBookmark}
//                 />
//               ))}
//             </div>
//           ) : (
//             <p className="mt-8 text-[15px] font-light text-white/75">
//               {activeSection === "bookmarks" && !query.trim()
//                 ? "You haven’t bookmarked any titles yet."
//                 : "No titles found."}
//             </p>
//           )}
//         </section>
//       </main>
//     </div>
//   );
// }

// export default Home;

import { useMemo, useState } from "react";
import Navbar from "../components/Navbar.jsx";
import SearchBar from "../components/SearchBar.jsx";
import TrendingCard from "../components/TrendingCard.jsx";
import Bookmarked from "../components/pages/Bookmarked.jsx";
import MediaPage from "../components/pages/MediaPage.jsx";
import Movies from "../components/pages/Movies.jsx";
import TvSeries from "../components/pages/TvSeries.jsx";
import data from "../../data/data.json";

const trendingMedia = data.filter((item) => item.isTrending);
const recommendedMedia = data.filter((item) => !item.isTrending);

function Home() {
  const [activeSection, setActiveSection] = useState("home");
  const [query, setQuery] = useState("");
  const [bookmarkedTitles, setBookmarkedTitles] = useState(
    () => new Set(data.filter((item) => item.isBookmarked === true).map((item) => item.title)),
  );

  const filteredMedia = useMemo(() => {
    const searchTerm = query.trim().toLocaleLowerCase();
    const sourceMedia =
      activeSection === "home" && !searchTerm ? recommendedMedia : data;

    return sourceMedia.filter((media) => {
      const matchesSearch = !searchTerm || media.title.toLocaleLowerCase().includes(searchTerm);
      const matchesSection =
        activeSection === "home" ||
        (activeSection === "movies" && media.category === "Movie") ||
        (activeSection === "tv" && media.category === "TV Series") ||
        (activeSection === "bookmarks" && bookmarkedTitles.has(media.title));

      return matchesSearch && matchesSection;
    });
  }, [activeSection, bookmarkedTitles, query]);

  function toggleBookmark(title) {
    setBookmarkedTitles((current) => {
      const next = new Set(current);
      if (next.has(title)) {
        next.delete(title);
      } else {
        next.add(title);
      }
      return next;
    });
  }

  const showTrending = activeSection === "home" && !query.trim();
  const sectionTitle = query.trim()
    ? `Found ${filteredMedia.length} results for ‘${query.trim()}’`
    : activeSection === "movies"
      ? "Movies"
      : activeSection === "tv"
        ? "TV Series"
        : activeSection === "bookmarks"
          ? "Bookmarked"
          : "Recommended for you";

  return (
    <div className="min-h-screen overflow-x-hidden bg-dark-blue">
      <Navbar activeSection={activeSection} onNavigate={setActiveSection} />

      <main className="w-full px-5 pb-10 pt-20 lg:pb-12 lg:pl-[108px] lg:pr-8 lg:pt-8">
        <SearchBar value={query} onChange={setQuery} />

        <div key={activeSection} className="page-transition">
          {activeSection === "home" ? (
            <>
              {showTrending && (
                <section aria-labelledby="trending-heading" className="mt-5">
                  <h1
                    id="trending-heading"
                    className="text-xl font-light tracking-[-0.3px] text-white lg:text-2xl"
                  >
                    Trending
                  </h1>
                  <div className="hide-scrollbar -mr-5 mt-3 flex gap-4 overflow-x-auto pb-2 lg:-mr-8 lg:gap-5">
                    {trendingMedia.map((media) => (
                      <TrendingCard
                        key={media.title}
                        media={media}
                        isBookmarked={bookmarkedTitles.has(media.title)}
                        onToggleBookmark={toggleBookmark}
                      />
                    ))}
                  </div>
                </section>
              )}
              <MediaPage
                title={sectionTitle}
                headingId="media-heading"
                headingLevel="h2"
                sectionClassName={showTrending ? "mt-5" : "mt-6"}
                media={filteredMedia}
                bookmarkedTitles={bookmarkedTitles}
                onToggleBookmark={toggleBookmark}
              />
            </>
          ) : activeSection === "movies" ? (
            <Movies
              media={filteredMedia}
              query={query}
              bookmarkedTitles={bookmarkedTitles}
              onToggleBookmark={toggleBookmark}
            />
          ) : activeSection === "tv" ? (
            <TvSeries
              media={filteredMedia}
              query={query}
              bookmarkedTitles={bookmarkedTitles}
              onToggleBookmark={toggleBookmark}
            />
          ) : (
            <Bookmarked
              media={filteredMedia}
              query={query}
              bookmarkedTitles={bookmarkedTitles}
              onToggleBookmark={toggleBookmark}
            />
          )}
        </div>
      </main>
    </div>
  );
}

export default Home;