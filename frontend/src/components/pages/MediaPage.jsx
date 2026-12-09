import ShowCard from "../ShowCard.jsx";

function MediaPage({
  title,
  headingId,
  media,
  bookmarkedTitles,
  onToggleBookmark,
  headingLevel: Heading = "h1",
  sectionClassName = "mt-6",
  emptyMessage = "No titles found.",
}) {
  return (
    <section aria-labelledby={headingId} className={sectionClassName}>
      <Heading
        id={headingId}
        className="text-xl font-light tracking-[-0.3px] text-white lg:text-2xl"
      >
        {title}
      </Heading>
      {media.length > 0 ? (
        <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-6">
          {media.map((item) => (
            <ShowCard
              key={item.title}
              media={item}
              isBookmarked={bookmarkedTitles.has(item.title)}
              onToggleBookmark={onToggleBookmark}
            />
          ))}
        </div>
      ) : (
        emptyMessage && <p className="mt-6 text-sm font-light text-white/75">{emptyMessage}</p>
      )}
    </section>
  );
}

export default MediaPage;
