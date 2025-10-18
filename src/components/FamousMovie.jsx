import { useState } from 'react';
import { Link } from 'react-router-dom';

const FamousMovie = () => {
    const [activeCategory, setActiveCategory] = useState('all');

    const categories = [
        { id: 'all', name: 'All Movies' },
        { id: 'action', name: 'Action' },
        { id: 'drama', name: 'Drama' },
        { id: 'sci-fi', name: 'Sci-Fi' },
        { id: 'comedy', name: 'Comedy' }
    ];

    const movies = [
        {
            id: 1,
            title: "Inception",
            year: "2010",
            rating: "4.8",
            duration: "2h 28m",
            genre: ["Action", "Sci-Fi"],
            image: "https://images.unsplash.com/photo-1635805737707-575885ab0820?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            popularity: "98%",
            director: "Christopher Nolan",
            description: "A thief who steals corporate secrets through dream-sharing technology."
        },
        {
            id: 2,
            title: "The Dark Knight",
            year: "2008",
            rating: "4.9",
            duration: "2h 32m",
            genre: ["Action", "Drama"],
            image: "https://images.unsplash.com/photo-1489599809505-fc6acc3a1b14?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            popularity: "99%",
            director: "Christopher Nolan",
            description: "Batman faces the Joker, a criminal mastermind seeking to create chaos."
        },
        {
            id: 3,
            title: "Interstellar",
            year: "2014",
            rating: "4.7",
            duration: "2h 49m",
            genre: ["Sci-Fi", "Drama"],
            image: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            popularity: "97%",
            director: "Christopher Nolan",
            description: "A team of explorers travel through a wormhole in search of a new home for humanity."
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
            description: "Two imprisoned men bond over a number of years, finding solace and eventual redemption."
        },
        {
            id: 5,
            title: "Avengers: Endgame",
            year: "2019",
            rating: "4.8",
            duration: "3h 1m",
            genre: ["Action", "Sci-Fi"],
            image: "https://images.unsplash.com/photo-1635805737707-575885ab0820?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            popularity: "96%",
            director: "Anthony & Joe Russo",
            description: "The Avengers take one final stand against Thanos in this epic conclusion."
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
            description: "The aging patriarch of an organized crime dynasty transfers control to his reluctant son."
        },
        {
            id: 7,
            title: "Pulp Fiction",
            year: "1994",
            rating: "4.7",
            duration: "2h 34m",
            genre: ["Drama", "Crime"],
            image: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            popularity: "95%",
            director: "Quentin Tarantino",
            description: "The lives of two mob hitmen, a boxer, and a pair of diner bandits intertwine."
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
            description: "A computer hacker learns from mysterious rebels about the true nature of his reality."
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
                    <h2 className="text-5xl font-bold text-white mb-6">
                        Famous <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Movies</span>
                    </h2>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                        Discover the most iconic and beloved movies that have shaped cinema history
                    </p>
                </div>

                {/* Category Filters */}
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {categories.map((category) => (
                        <button
                            key={category.id}
                            onClick={() => setActiveCategory(category.id)}
                            className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:-translate-y-1 ${
                                activeCategory === category.id
                                    ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/30'
                                    : 'bg-white/10 text-gray-300 hover:bg-white/20 border border-white/10'
                            }`}
                        >
                            {category.name}
                        </button>
                    ))}
                </div>

                {/* Movies Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {filteredMovies.map((movie) => (
                        <Link
                            key={movie.id}
                            to={`/movie/${movie.id}`}
                            className="group relative bg-gray-800 rounded-2xl overflow-hidden hover:transform hover:scale-105 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/20 block"
                        >
                            {/* Movie Image */}
                            <div className="relative overflow-hidden">
                                <img
                                    src={movie.image}
                                    alt={movie.title}
                                    className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                
                                {/* Overlay Gradient */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                
                                {/* Popularity Badge */}
                                <div className="absolute top-4 right-4 bg-gradient-to-r from-green-400 to-cyan-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                                    {movie.popularity}
                                </div>
                                
                                {/* Quick Actions */}
                                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                                    <button 
                                        className="bg-cyan-500 text-white p-3 rounded-full hover:bg-cyan-600 transition-colors duration-300 shadow-lg"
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
                                        className="bg-white/20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/30 transition-colors duration-300 border border-white/20"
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
                            </div>

                            {/* Movie Info */}
                            <div className="p-6">
                                {/* Title and Year */}
                                <div className="flex items-start justify-between mb-3">
                                    <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors duration-300">
                                        {movie.title}
                                    </h3>
                                    <span className="text-cyan-400 font-semibold text-sm bg-cyan-400/10 px-2 py-1 rounded">
                                        {movie.year}
                                    </span>
                                </div>

                                {/* Meta Info */}
                                <div className="flex items-center justify-between text-gray-400 text-sm mb-4">
                                    <span>{movie.duration}</span>
                                    <div className="flex items-center space-x-1">
                                        <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                        </svg>
                                        <span>{movie.rating}</span>
                                    </div>
                                </div>

                                {/* Genres */}
                                <div className="flex flex-wrap gap-2">
                                    {movie.genre.map((genre, index) => (
                                        <span
                                            key={index}
                                            className="px-3 py-1 bg-white/10 text-gray-300 rounded-full text-xs font-medium border border-white/10"
                                        >
                                            {genre}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* View More Button */}
                <div className="text-center mt-12">
                    <Link
                        to="/movies"
                        className="inline-block bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-2xl hover:shadow-cyan-500/30 transition-all duration-300 transform hover:-translate-y-1"
                    >
                        View All Movies
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default FamousMovie;