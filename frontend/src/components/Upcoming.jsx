import { Link, NavLink } from "react-router-dom";

// A simple JS Class to structure media items
class MediaItem {
  constructor(id, title, year, category, isEarlyAccess, thumbnail) {
    this.id = id;
    this.title = title;
    this.year = year;
    this.category = category;
    this.isEarlyAccess = isEarlyAccess;
    this.thumbnail = thumbnail;
  }

  getBadgeText() {
    return this.isEarlyAccess ? "Early Access" : "Coming Soon";
  }

  getSummary() {
    return `${this.title} (${this.year}) - ${this.category}`;
  }
}

const upcomingList = [
  new MediaItem(1, "Solaris Drift", 2026, "Movie", true, "/assets/thumbnails/beyond-earth/regular/small.jpg"),
  new MediaItem(2, "Neon Harbour", 2026, "TV Series", false, "/assets/thumbnails/bottom-gear/regular/small.jpg"),
  new MediaItem(3, "Echoes of Mars", 2027, "Movie", true, "/assets/thumbnails/undiscovered-cities/regular/small.jpg"),
  new MediaItem(4, "Same Answer 2", 2027, "TV Series", false, "/assets/thumbnails/same-answer-2/regular/small.jpg"),
];

// BUGGY CHILD COMPONENT: Needs destructuring, ternary logic, and Tailwind fixes
//
function UpcomingCard({item}) {
    const { id, title, year, category, isEarlyAccess, thumbnail } = item;
  return (
    <div className="bg-semi-dark-blue p-4 rounded-lg hover:scale-[1.02] transition-transform duration-200">
      <img src={thumbnail} alt={item.getSummary()} className="w-full h-36 object-cover rounded" />
      
      {/* TODO: Replace this hardcoded badge with a dynamic ternary expression */}
      <span className= {`inline-block mt-2 px-2 py-1 text-xs rounded ${isEarlyAccess ? "bg-red-500" : "bg-gray-600"} text-white`}>
        {item.getBadgeText()}
      </span>
      

      <h3 className="text-white font-bold mt-2">{title}</h3>
      <p className="text-greyish-blue text-sm flex items-center gap-1.5">
            <span>{year}</span>
            <span>•</span>
            <span className="flex items-center gap-1">
                <img src= {category === "Movie" ? "/assets/icon-category-movie.svg": "/assets/icon-category-tv.svg"} alt="" className="w-3 h-3"/>
                {category}
            </span>
        </p>

      {/* TODO: Turn this into a React Router Link going to `/details/${id}` */}
      <Link to={`/details/${id}`} className="text-red text-sm mt-3 inline-block">
         View Details →
        </Link>
    </div>
  );
}

// PARENT COMPONENT
function UpcomingPreview() {
  return (
    <section className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-white">Upcoming Releases</h2>
        <NavLink to="/movies" className={({ isActive }) => isActive ? "text-white underline" : "text-slate-400 hover:text-white"}>See All Movies</NavLink>
      </div>

      {/* TODO: Render all items from upcomingList using .map() instead of hardcoding index [0] */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* <UpcomingCard item={upcomingList[0]} /> */}
        {upcomingList.map(movie => <UpcomingCard key={movie.id} item={movie}/>)}
      </div>
    </section>
  );
}

export default UpcomingPreview;