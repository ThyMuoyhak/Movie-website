import { useState } from 'react';
import { Link } from 'react-router-dom';

const FamousMovie = () => {
    const [activeCategory, setActiveCategory] = useState('all');
    const [hoveredMovie, setHoveredMovie] = useState(null);

    const categories = [
        { id: 'all', name: 'All Movies' },
        { id: 'action', name: 'Action' },
        { id: 'drama', name: 'Drama' },
        { id: 'sci-fi', name: 'Sci-Fi' },
        { id: 'comedy', name: 'Comedy' },
        { id: 'thriller', name: 'Thriller' }
    ];

    const movies = [
        {
            id: 1,
            title: "Inception",
            year: "2010",
            rating: "4.8",
            duration: "2h 28m",
            genre: ["Action", "Sci-Fi", "Thriller"],
            image: "https://images.unsplash.com/photo-1635805737707-575885ab0820?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            popularity: "98%",
            director: "Christopher Nolan",
            description: "A thief who steals corporate secrets through dream-sharing technology.",
            featured: true
        },
        {
            id: 2,
            title: "The Dark Knight",
            year: "2008",
            rating: "4.9",
            duration: "2h 32m",
            genre: ["Action", "Drama", "Crime"],
            image: "https://images.unsplash.com/photo-1489599809505-fc6acc3a1b14?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            popularity: "99%",
            director: "Christopher Nolan",
            description: "Batman faces the Joker, a criminal mastermind seeking to create chaos.",
            featured: true
        },
        {
            id: 3,
            title: "Interstellar",
            year: "2014",
            rating: "4.7",
            duration: "2h 49m",
            genre: ["Sci-Fi", "Drama", "Adventure"],
            image: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            popularity: "97%",
            director: "Christopher Nolan",
            description: "A team of explorers travel through a wormhole in search of a new home.",
            featured: false
        },
        {
            id: 4,
            title: "The Shawshank Redemption",
            year: "1994",
            rating: "4.9",
            duration: "2h 22m",
            genre: ["Drama"],
            image: "https://images.unsplash.com/photo-1489599809505-fc6acc3a1b14?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            popularity: "99%",
            director: "Frank Darabont",
            description: "Two imprisoned men bond over years, finding solace and redemption.",
            featured: false
        },
        {
            id: 5,
            title: "Avengers: Endgame",
            year: "2019",
            rating: "4.8",
            duration: "3h 1m",
            genre: ["Action", "Sci-Fi", "Adventure"],
            image: "https://images.unsplash.com/photo-1635805737707-575885ab0820?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            popularity: "96%",
            director: "Anthony & Joe Russo",
            description: "The Avengers take one final stand against Thanos.",
            featured: true
        },
        {
            id: 6,
            title: "The Godfather",
            year: "1972",
            rating: "4.9",
            duration: "2h 55m",
            genre: ["Drama", "Crime"],
            image: "https://images.unsplash.com/photo-1489599809505-fc6acc3a1b14?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            popularity: "98%",
            director: "Francis Ford Coppola",
            description: "The aging patriarch transfers control to his reluctant son.",
            featured: false
        },
        {
            id: 7,
            title: "Pulp Fiction",
            year: "1994",
            rating: "4.7",
            duration: "2h 34m",
            genre: ["Drama", "Crime", "Thriller"],
            image: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            popularity: "95%",
            director: "Quentin Tarantino",
            description: "The lives of two mob hitmen, a boxer, and diner bandits intertwine.",
            featured: false
        },
        {
            id: 8,
            title: "The Matrix",
            year: "1999",
            rating: "4.8",
            duration: "2h 16m",
            genre: ["Action", "Sci-Fi"],
            image: "https://images.unsplash.com/photo-1635805737707-575885ab0820?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            popularity: "97%",
            director: "The Wachowskis",
            description: "A hacker learns about the true nature of his reality.",
            featured: true
        }
    ];

    const filteredMovies = activeCategory === 'all' 
        ? movies 
        : movies.filter(movie => movie.genre.includes(activeCategory));

    return (
        <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
            <div className="container mx-auto px-6">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center space-x-3 bg-gray-800/50 backdrop-blur-sm border border-gray-700 px-6 py-3 rounded-2xl mb-6">
                        <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                        <span className="text-emerald-300 font-semibold text-sm uppercase tracking-wider">Cinema Classics</span>
                    </div>
                    <h2 className="text-5xl lg:text-6xl font-black text-white mb-6">
                        Iconic <span className="bg-gradient-to-r from-emerald-300 to-cyan-400 bg-clip-text text-transparent">Masterpieces</span>
                    </h2>
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
                        Explore timeless cinematic treasures that have defined generations and continue to inspire audiences worldwide.
                    </p>
                </div>

                {/* Enhanced Category Filters */}
                <div className="flex flex-wrap justify-center gap-3 mb-16">
                    {categories.map((category) => (
                        <button
                            key={category.id}
                            onClick={() => setActiveCategory(category.id)}
                            className={`group relative px-6 py-3 rounded-2xl font-semibold transition-all duration-300 transform hover:-translate-y-1 ${
                                activeCategory === category.id
                                    ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-2xl shadow-emerald-500/25'
                                    : 'bg-gray-800/60 backdrop-blur-sm text-gray-300 hover:text-white hover:bg-gray-700/60 border border-gray-700'
                            }`}
                        >
                            <span className="relative z-10">{category.name}</span>
                            {activeCategory === category.id && (
                                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-2xl animate-pulse opacity-75"></div>
                            )}
                        </button>
                    ))}
                </div>

                {/* Movies Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {filteredMovies.map((movie) => (
                        <div
                            key={movie.id}
                            className="group relative"
                            onMouseEnter={() => setHoveredMovie(movie.id)}
                            onMouseLeave={() => setHoveredMovie(null)}
                        >
                            <Link
                                to={`/movie/${movie.id}`}
                                className="block relative bg-gray-800 rounded-3xl overflow-hidden hover:transform hover:scale-105 transition-all duration-500 hover:shadow-2xl hover:shadow-emerald-500/10 border border-gray-700/50"
                            >
                                {/* Featured Badge */}
                                {movie.featured && (
                                    <div className="absolute top-4 left-4 z-20 bg-gradient-to-r from-amber-500 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg flex items-center space-x-1">
                                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                        </svg>
                                        <span>Featured</span>
                                    </div>
                                )}

                                {/* Movie Image Container */}
                                <div className="relative overflow-hidden">
                                    <img
                                        src={movie.image}
                                        alt={movie.title}
                                        className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                    
                                    {/* Enhanced Overlay Gradient */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-300"></div>
                                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                    
                                    {/* Popularity Badge */}
                                    <div className="absolute top-4 right-4 bg-gray-900/90 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg border border-gray-600">
                                        ⭐ {movie.popularity}
                                    </div>
                                    
                                    {/* Quick Actions */}
                                    <div className={`absolute bottom-4 left-4 right-4 flex justify-between items-center transition-all duration-500 ${
                                        hoveredMovie === movie.id ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                                    }`}>
                                        <button 
                                            className="bg-gradient-to-r from-emerald-500 to-cyan-500 text-white p-3 rounded-2xl hover:from-emerald-600 hover:to-cyan-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-110"
                                            onClick={(e) => {
                                                e.preventDefault();
                                                e.stopPropagation();
                                                // Add play functionality here
                                            }}
                                        >
                                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                                            </svg>
                                        </button>
                                        <button 
                                            className="bg-gray-800/80 backdrop-blur-sm text-white p-3 rounded-2xl hover:bg-gray-700/80 transition-all duration-300 border border-gray-600 hover:border-cyan-400 shadow-lg hover:shadow-xl transform hover:scale-110"
                                            onClick={(e) => {
                                                e.preventDefault();
                                                e.stopPropagation();
                                                // Add favorite functionality here
                                            }}
                                        >
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                            </svg>
                                        </button>
                                    </div>

                                    {/* Director Info on Hover */}
                                    <div className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center transition-all duration-500 ${
                                        hoveredMovie === movie.id ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
                                    }`}>
                                        <p className="text-white font-semibold text-sm bg-black/50 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
                                            Directed by {movie.director}
                                        </p>
                                    </div>
                                </div>

                                {/* Movie Info */}
                                <div className="p-6">
                                    {/* Title and Year */}
                                    <div className="flex items-start justify-between mb-3">
                                        <h3 className="text-xl font-bold text-white group-hover:text-emerald-300 transition-colors duration-300 line-clamp-1 flex-1 mr-3">
                                            {movie.title}
                                        </h3>
                                        <span className="text-cyan-300 font-semibold text-sm bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20 flex-shrink-0">
                                            {movie.year}
                                        </span>
                                    </div>

                                    {/* Description */}
                                    <p className="text-gray-400 text-sm mb-4 line-clamp-2 leading-relaxed">
                                        {movie.description}
                                    </p>

                                    {/* Meta Info */}
                                    <div className="flex items-center justify-between text-gray-400 text-sm mb-4">
                                        <span className="flex items-center space-x-1">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                            <span>{movie.duration}</span>
                                        </span>
                                        <div className="flex items-center space-x-1">
                                            <svg className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                            </svg>
                                            <span className="font-semibold">{movie.rating}</span>
                                        </div>
                                    </div>

                                    {/* Genres */}
                                    <div className="flex flex-wrap gap-2">
                                        {movie.genre.map((genre, index) => (
                                            <span
                                                key={index}
                                                className="px-3 py-1 bg-gray-700/50 text-gray-300 rounded-full text-xs font-medium border border-gray-600 hover:border-emerald-400 hover:text-emerald-300 transition-all duration-300"
                                            >
                                                {genre}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* Glow Effect */}
                                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/0 via-cyan-500/0 to-blue-500/0 group-hover:from-emerald-500/10 group-hover:via-cyan-500/10 group-hover:to-blue-500/10 rounded-3xl transition-all duration-500 pointer-events-none"></div>
                            </Link>
                        </div>
                    ))}
                </div>

                {/* Enhanced View More Button */}
                <div className="text-center mt-16">
                    <Link
                        to="/movies"
                        className="group inline-flex items-center space-x-4 bg-gray-800/60 backdrop-blur-sm hover:bg-gray-700/60 text-white px-8 py-4 rounded-2xl font-bold text-lg border border-gray-600 hover:border-cyan-400 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl"
                    >
                        <span>Explore All Movies</span>
                        <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default FamousMovie;