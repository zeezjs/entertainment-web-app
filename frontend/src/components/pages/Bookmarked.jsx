import MediaPage from "./MediaPage.jsx";

function Bookmarked({ media, query, bookmarkedTitles, onToggleBookmark }) {
  const searchTerm = query.trim();

  if (searchTerm) {
    return (
      <MediaPage
        title={`Found ${media.length} results for ‘${searchTerm}’`}
        headingId="bookmarked-search-heading"
        media={media}
        bookmarkedTitles={bookmarkedTitles}
        onToggleBookmark={onToggleBookmark}
      />
    );
  }

  if (media.length === 0) {
    return (
      <section aria-labelledby="bookmarked-heading" className="mt-6">
        <h1
          id="bookmarked-heading"
          className="text-xl font-light tracking-[-0.3px] text-white lg:text-2xl"
        >
          Bookmarked
        </h1>
        <p className="mt-6 text-sm font-light text-white/75">
          You haven’t bookmarked any titles yet.
        </p>
      </section>
    );
  }

  const bookmarkedMovies = media.filter((item) => item.category === "Movie");
  const bookmarkedSeries = media.filter((item) => item.category === "TV Series");

  return (
    <>
      <MediaPage
        title="Bookmarked Movies"
        headingId="bookmarked-movies-heading"
        media={bookmarkedMovies}
        bookmarkedTitles={bookmarkedTitles}
        onToggleBookmark={onToggleBookmark}
        emptyMessage={null}
      />
      <MediaPage
        title="Bookmarked TV Series"
        headingId="bookmarked-tv-series-heading"
        media={bookmarkedSeries}
        bookmarkedTitles={bookmarkedTitles}
        onToggleBookmark={onToggleBookmark}
        emptyMessage={null}
      />
    </>
  );
}

export default Bookmarked;
