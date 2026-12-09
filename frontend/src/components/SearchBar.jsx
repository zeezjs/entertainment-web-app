// function SearchBar({ value, onChange }) {
//   return (
//     <label className="flex h-8 w-full max-w-[381px] items-center gap-4">
//       <img
//         src="/assets/icon-search.svg"
//         alt=""
//         aria-hidden="true"
//         width="32"
//         height="32"
//         className="h-6 w-6 shrink-0"
//       />
//       <input
//         type="search"
//         value={value}
//         onChange={(event) => onChange(event.target.value)}
//         aria-label="Search for movies or TV series"
//         placeholder="Search for movies or TV series"
//         className="min-w-0 flex-1 border-b border-transparent bg-transparent pb-2 text-base font-light leading-8 text-white outline-none caret-red placeholder:text-white/50 focus:border-greyish-blue lg:text-lg"
//       />
//     </label>
//   );
// }

// export default SearchBar;


function SearchBar({ value, onChange }) {
  return (
    <label className="flex w-full max-w-[360px] items-center gap-3">
      <img
        src="/assets/icon-search.svg"
        alt=""
        aria-hidden="true"
        width="20"
        height="20"
        className="h-5 w-5 shrink-0"
      />
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label="Search for movies or TV series"
        placeholder="Search for movies or TV series"
        className="min-w-0 flex-1 border-b border-transparent bg-transparent pb-1.5 text-[15px] font-light leading-6 text-white caret-red outline-none placeholder:text-white/50 focus:border-greyish-blue lg:text-base"
      />
    </label>
  );
}

export default SearchBar;