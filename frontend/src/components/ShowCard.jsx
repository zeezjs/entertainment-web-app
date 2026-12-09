// function ShowCard({ media, isBookmarked, onToggleBookmark }) {
//   const thumbnail = media.thumbnail.regular.large.replace(/^\.\/assets\//, "/assets/");
//   const categoryIcon =
//     media.category === "Movie"
//       ? "/assets/icon-category-movie.svg"
//       : "/assets/icon-category-tv.svg";

//   return (
//     <article className="min-w-0">
//       <div className="relative aspect-[280/174] overflow-hidden rounded-lg">
//         <img
//           src={thumbnail}
//           alt=""
//           loading="lazy"
//           className="h-full w-full object-cover"
//         />
//         <button
//           type="button"
//           aria-label={`${isBookmarked ? "Remove" : "Add"} ${media.title} ${isBookmarked ? "from" : "to"} bookmarks`}
//           aria-pressed={isBookmarked}
//           onClick={() => onToggleBookmark(media.title)}
//           className="group absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-dark-blue/60 transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
//         >
//           <img
//             src={
//               isBookmarked
//                 ? "/assets/icon-bookmark-full.svg"
//                 : "/assets/icon-bookmark-empty.svg"
//             }
//             alt=""
//             aria-hidden="true"
//             width="12"
//             height="14"
//             className="h-[14px] w-3 group-hover:invert"
//           />
//         </button>
//       </div>

//       <div
//         aria-label={`${media.year}, ${media.category}, rated ${media.rating}`}
//         className="mt-2 flex items-center gap-[6px] text-[13px] font-light leading-4 text-white/75"
//       >
//         <span>{media.year}</span>
//         <span aria-hidden="true" className="h-[3px] w-[3px] rounded-full bg-white/75" />
//         <span className="flex items-center gap-1">
//           <img src={categoryIcon} alt="" aria-hidden="true" className="h-3 w-3" />
//           {media.category}
//         </span>
//         <span aria-hidden="true" className="h-[3px] w-[3px] rounded-full bg-white/75" />
//         <span>{media.rating}</span>
//       </div>
//       <h3 className="mt-0.5 truncate text-lg font-medium leading-[23px] text-white">
//         {media.title}
//       </h3>
//     </article>
//   );
// }

// export default ShowCard;


function ShowCard({ media, isBookmarked, onToggleBookmark }) {
  const thumbnail = media.thumbnail.regular.large.replace(/^\.\/assets\//, "/assets/");
  const categoryIcon =
    media.category === "Movie"
      ? "/assets/icon-category-movie.svg"
      : "/assets/icon-category-tv.svg";

  return (
    <article className="min-w-0">
      <div className="relative aspect-[280/174] overflow-hidden rounded-lg">
        <img
          src={thumbnail}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover"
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
      </div>

      <div
        aria-label={`${media.year}, ${media.category}, rated ${media.rating}`}
        className="mt-2 flex items-center gap-1.5 text-xs font-light text-white/75"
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
      <h3 className="mt-0.5 truncate text-[15px] font-medium leading-5 text-white">
        {media.title}
      </h3>
    </article>
  );
}

export default ShowCard;