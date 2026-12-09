import MediaPage from "./MediaPage.jsx";

function Movies({ media, query, bookmarkedTitles, onToggleBookmark }) {
  const searchTerm = query.trim();

  return (
    <MediaPage
      title={searchTerm ? `Found ${media.length} results for ‘${searchTerm}’` : "Movies"}
      headingId="movies-heading"
      media={media}
      bookmarkedTitles={bookmarkedTitles}
      onToggleBookmark={onToggleBookmark}
    />
  );
}

export default Movies;
