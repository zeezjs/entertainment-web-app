import MediaPage from "./MediaPage.jsx";

function TvSeries({ media, query, bookmarkedTitles, onToggleBookmark }) {
  const searchTerm = query.trim();

  return (
    <MediaPage
      title={searchTerm ? `Found ${media.length} results for ‘${searchTerm}’` : "TV Series"}
      headingId="tv-series-heading"
      media={media}
      bookmarkedTitles={bookmarkedTitles}
      onToggleBookmark={onToggleBookmark}
    />
  );
}

export default TvSeries;
