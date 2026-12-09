// function TrendingCard({ media, isBookmarked, onToggleBookmark }) {
//   const thumbnail = media.thumbnail.trending.large.replace(/^\.\/assets\//, "/assets/");
//   const categoryIcon =
//     media.category === "Movie"
//       ? "/assets/icon-category-movie.svg"
//       : "/assets/icon-category-tv.svg";

//   return (
//     <article className="relative aspect-[47/23] w-[240px] flex-none overflow-hidden rounded-lg sm:w-[340px] lg:w-[380px]">
//       <img
//         src={thumbnail}
//         alt=""
//         className="absolute inset-0 h-full w-full object-cover"
//       />
//       <div
//         aria-hidden="true"
//         className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent"
//       />

//       <button
//         type="button"
//         aria-label={`${isBookmarked ? "Remove" : "Add"} ${media.title} ${isBookmarked ? "from" : "to"} bookmarks`}
//         aria-pressed={isBookmarked}
//         onClick={() => onToggleBookmark(media.title)}
//         className="group absolute right-4 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-dark-blue/60 transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
//       >
//         <img
//           src={
//             isBookmarked
//               ? "/assets/icon-bookmark-full.svg"
//               : "/assets/icon-bookmark-empty.svg"
//           }
//           alt=""
//           aria-hidden="true"
//           width="12"
//           height="14"
//           className="h-[14px] w-3 group-hover:invert"
//         />
//       </button>

//       <div className="absolute bottom-4 left-4 right-4">
//         <div
//           aria-label={`${media.year}, ${media.category}, rated ${media.rating}`}
//           className="flex items-center gap-2 text-[15px] font-light leading-[19px] text-white/75"
//         >
//           <span>{media.year}</span>
//           <span aria-hidden="true" className="h-[3px] w-[3px] rounded-full bg-white/75" />
//           <span className="flex items-center gap-1">
//             <img src={categoryIcon} alt="" aria-hidden="true" className="h-3 w-3" />
//             {media.category}
//           </span>
//           <span aria-hidden="true" className="h-[3px] w-[3px] rounded-full bg-white/75" />
//           <span>{media.rating}</span>
//         </div>
//         <h3 className="mt-1 truncate text-2xl font-medium leading-[30px] text-white">
//           {media.title}
//         </h3>
//       </div>
//     </article>
//   );
// }

// export default TrendingCard;


function TrendingCard({ media, isBookmarked, onToggleBookmark }) {
  const thumbnail = media.thumbnail.trending.large.replace(/^\.\/assets\//, "/assets/");
  const categoryIcon =
    media.category === "Movie"
      ? "/assets/icon-category-movie.svg"
      : "/assets/icon-category-tv.svg";

  return (
    <article className="relative aspect-[47/23] w-[220px] flex-none overflow-hidden rounded-lg sm:w-[290px] lg:w-[320px]">
      <img
        src={thumbnail}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent"
      />

      <button
        type="button"
        aria-label={`${isBookmarked ? "Remove" : "Add"} ${media.title} ${isBookmarked ? "from" : "to"} bookmarks`}
        aria-pressed={isBookmarked}
        onClick={() => onToggleBookmark(media.title)}
        className="group absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-dark-blue/60 transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
      >
        <img
          src={
            isBookmarked
              ? "/assets/icon-bookmark-full.svg"
              : "/assets/icon-bookmark-empty.svg"
          }
          alt=""
          aria-hidden="true"
          width="11"
          height="13"
          className="h-[13px] w-[11px] group-hover:invert"
        />
      </button>

      <div className="absolute bottom-3 left-3 right-3">
        <div
          aria-label={`${media.year}, ${media.category}, rated ${media.rating}`}
          className="flex items-center gap-1.5 text-xs font-light text-white/75"
        >
          <span>{media.year}</span>
          <span aria-hidden="true" className="h-[3px] w-[3px] rounded-full bg-white/75" />
          <span className="flex items-center gap-1">
            <img src={categoryIcon} alt="" aria-hidden="true" className="h-3 w-3" />
            {media.category}
          </span>
          <span aria-hidden="true" className="h-[3px] w-[3px] rounded-full bg-white/75" />
          <span>{media.rating}</span>
        </div>
        <h3 className="mt-0.5 truncate text-lg font-medium leading-6 text-white">
          {media.title}
        </h3>
      </div>
    </article>
  );
}

export default TrendingCard;