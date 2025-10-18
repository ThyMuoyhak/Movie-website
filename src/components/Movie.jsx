import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Movie = () => {
    const [activeCategory, setActiveCategory] = useState('all');
    const [sortBy, setSortBy] = useState('popularity');
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const moviesPerPage = 12;

    const categories = [
        { id: 'all', name: 'All Movies' },
        { id: 'action', name: 'Action' },
        { id: 'drama', name: 'Drama' },
        { id: 'sci-fi', name: 'Sci-Fi' },
        { id: 'comedy', name: 'Comedy' },
        { id: 'thriller', name: 'Thriller' },
        { id: 'romance', name: 'Romance' },
        { id: 'horror', name: 'Horror' },
        { id: 'adventure', name: 'Adventure' },
        { id: 'fantasy', name: 'Fantasy' }
    ];

    const sortOptions = [
        { id: 'popularity', name: 'Most Popular' },
        { id: 'rating', name: 'Highest Rated' },
        { id: 'newest', name: 'Newest First' },
        { id: 'oldest', name: 'Oldest First' },
        { id: 'title', name: 'Title A-Z' }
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
            description: "A thief who steals corporate secrets through dream-sharing technology."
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
            description: "Batman faces the Joker, a criminal mastermind seeking to create chaos."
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
            description: "A team of explorers travel through a wormhole in search of a new home."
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
            description: "Two imprisoned men bond over years, finding solace and redemption."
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
            description: "The Avengers take one final stand against Thanos."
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
            description: "The aging patriarch transfers control to his reluctant son."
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
            description: "The lives of two mob hitmen, a boxer, and diner bandits intertwine."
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
            description: "A hacker learns about the true nature of his reality."
        },
        {
            id: 9,
            title: "Forrest Gump",
            year: "1994",
            rating: "4.7",
            duration: "2h 22m",
            genre: ["Drama", "Romance"],
            image: "https://images.unsplash.com/photo-1489599809505-fc6acc3a1b14?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            popularity: "94%",
            director: "Robert Zemeckis",
            description: "The presidencies of Kennedy and Johnson through the eyes of an Alabama man."
        },
        {
            id: 10,
            title: "The Lord of the Rings: The Fellowship of the Ring",
            year: "2001",
            rating: "4.8",
            duration: "2h 58m",
            genre: ["Adventure", "Fantasy", "Drama"],
            image: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            popularity: "96%",
            director: "Peter Jackson",
            description: "A meek Hobbit begins a quest to destroy the One Ring."
        },
        {
            id: 11,
            title: "Fight Club",
            year: "1999",
            rating: "4.6",
            duration: "2h 19m",
            genre: ["Drama", "Thriller"],
            image: "https://images.unsplash.com/photo-1635805737707-575885ab0820?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            popularity: "93%",
            director: "David Fincher",
            description: "An insomniac office worker forms an underground fight club."
        },
        {
            id: 12,
            title: "The Silence of the Lambs",
            year: "1991",
            rating: "4.7",
            duration: "1h 58m",
            genre: ["Thriller", "Horror", "Crime"],
            image: "https://images.unsplash.com/photo-1489599809505-fc6acc3a1b14?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            popularity: "95%",
            director: "Jonathan Demme",
            description: "A young F.B.I. cadet must confide in an incarcerated manipulative killer."
        },
        {
            id: 13,
            title: "La La Land",
            year: "2016",
            rating: "4.3",
            duration: "2h 8m",
            genre: ["Romance", "Drama", "Musical"],
            image: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            popularity: "91%",
            director: "Damien Chazelle",
            description: "While navigating their careers in Los Angeles, a pianist and an actress fall in love."
        },
        {
            id: 14,
            title: "The Shining",
            year: "1980",
            rating: "4.5",
            duration: "2h 26m",
            genre: ["Horror", "Drama"],
            image: "https://images.unsplash.com/photo-1635805737707-575885ab0820?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            popularity: "92%",
            director: "Stanley Kubrick",
            description: "A family heads to an isolated hotel for the winter where a sinister presence influences the father."
        },
        {
            id: 15,
            title: "Back to the Future",
            year: "1985",
            rating: "4.7",
            duration: "1h 56m",
            genre: ["Adventure", "Comedy", "Sci-Fi"],
            image: "https://images.unsplash.com/photo-1489599809505-fc6acc3a1b14?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            popularity: "94%",
            director: "Robert Zemeckis",
            description: "Marty McFly, a 17-year-old high school student, is accidentally sent thirty years into the past."
        },
        {
            id: 16,
            title: "The Social Network",
            year: "2010",
            rating: "4.4",
            duration: "2h 0m",
            genre: ["Drama", "Biography"],
            image: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            popularity: "90%",
            director: "David Fincher",
            description: "Harvard student Mark Zuckerberg creates the social networking site that would become Facebook."
        }
    ];

    // Filter and sort movies
    const filteredAndSortedMovies = movies
        .filter(movie => {
            const matchesCategory = activeCategory === 'all' || movie.genre.includes(activeCategory);
            const matchesSearch = movie.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                movie.director.toLowerCase().includes(searchTerm.toLowerCase());
            return matchesCategory && matchesSearch;
        })
        .sort((a, b) => {
            switch (sortBy) {
                case 'rating':
                    return parseFloat(b.rating) - parseFloat(a.rating);
                case 'newest':
                    return parseInt(b.year) - parseInt(a.year);
                case 'oldest':
                    return parseInt(a.year) - parseInt(b.year);
                case 'title':
                    return a.title.localeCompare(b.title);
                case 'popularity':
                default:
                    return parseFloat(b.popularity) - parseFloat(a.popularity);
            }
        });

    // Pagination
    const indexOfLastMovie = currentPage * moviesPerPage;
    const indexOfFirstMovie = indexOfLastMovie - moviesPerPage;
    const currentMovies = filteredAndSortedMovies.slice(indexOfFirstMovie, indexOfLastMovie);
    const totalPages = Math.ceil(filteredAndSortedMovies.length / moviesPerPage);

    useEffect(() => {
        setCurrentPage(1); // Reset to first page when filters change
    }, [activeCategory, searchTerm, sortBy]);

    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black pt-20">
            <div className="container mx-auto px-6 py-12">
                {/* Page Header */}
                <div className="text-center mb-12">
                    <h1 className="text-6xl font-bold text-white mb-6">
                        All <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Movies</span>
                    </h1>
                    <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                        Browse our complete collection of iconic films. Filter by genre, search by title, or sort to find your next favorite movie.
                    </p>
                </div>

                {/* Search and Filter Bar */}
                <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-white/10 mb-8">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Search Input */}
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Search movies or directors..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full bg-white/10 border border-white/20 text-white placeholder-gray-400 px-4 py-3 pl-12 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all duration-300"
                            />
                            <svg className="w-5 h-5 text-gray-400 absolute left-4 top-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </div>

                        {/* Sort Dropdown */}
                        <div className="relative">
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="w-full bg-white/10 border border-white/20 text-white px-4 py-3 pr-10 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all duration-300 appearance-none"
                            >
                                {sortOptions.map(option => (
                                    <option key={option.id} value={option.id} className="bg-gray-800">
                                        {option.name}
                                    </option>
                                ))}
                            </select>
                            <svg className="w-4 h-4 text-gray-400 absolute right-4 top-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>

                        {/* Results Count */}
                        <div className="flex items-center justify-center lg:justify-end">
                            <span className="text-gray-400">
                                Showing <span className="text-white font-semibold">{currentMovies.length}</span> of{' '}
                                <span className="text-white font-semibold">{filteredAndSortedMovies.length}</span> movies
                            </span>
                        </div>
                    </div>
                </div>

                {/* Category Filters */}
                <div className="flex flex-wrap justify-center gap-3 mb-12">
                    {categories.map((category) => (
                        <button
                            key={category.id}
                            onClick={() => setActiveCategory(category.id)}
                            className={`px-5 py-2.5 rounded-xl font-medium transition-all duration-300 transform hover:-translate-y-0.5 ${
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
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-12">
                    {currentMovies.map((movie) => (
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
                                    <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors duration-300 line-clamp-1">
                                        {movie.title}
                                    </h3>
                                    <span className="text-cyan-400 font-semibold text-sm bg-cyan-400/10 px-2 py-1 rounded flex-shrink-0 ml-2">
                                        {movie.year}
                                    </span>
                                </div>

                                {/* Director */}
                                <p className="text-gray-400 text-sm mb-3 line-clamp-1">
                                    Director: {movie.director}
                                </p>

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
                                    {movie.genre.slice(0, 2).map((genre, index) => (
                                        <span
                                            key={index}
                                            className="px-2 py-1 bg-white/10 text-gray-300 rounded-full text-xs font-medium border border-white/10"
                                        >
                                            {genre}
                                        </span>
                                    ))}
                                    {movie.genre.length > 2 && (
                                        <span className="px-2 py-1 bg-white/10 text-gray-300 rounded-full text-xs font-medium border border-white/10">
                                            +{movie.genre.length - 2}
                                        </span>
                                    )}
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* No Results Message */}
                {currentMovies.length === 0 && (
                    <div className="text-center py-16">
                        <div className="w-24 h-24 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6">
                            <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-2">No movies found</h3>
                        <p className="text-gray-400 mb-6">Try adjusting your search or filter criteria</p>
                        <button
                            onClick={() => {
                                setSearchTerm('');
                                setActiveCategory('all');
                            }}
                            className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg hover:shadow-cyan-500/30 transition-all duration-300"
                        >
                            Clear Filters
                        </button>
                    </div>
                )}

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="flex justify-center items-center space-x-4">
                        <button
                            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                            disabled={currentPage === 1}
                            className="px-4 py-2 bg-white/10 text-white rounded-xl hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 border border-white/10"
                        >
                            Previous
                        </button>
                        
                        <div className="flex space-x-2">
                            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                                <button
                                    key={page}
                                    onClick={() => setCurrentPage(page)}
                                    className={`w-10 h-10 rounded-xl font-semibold transition-all duration-300 ${
                                        currentPage === page
                                            ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/30'
                                            : 'bg-white/10 text-gray-300 hover:bg-white/20 border border-white/10'
                                    }`}
                                >
                                    {page}
                                </button>
                            ))}
                        </div>
                        
                        <button
                            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                            disabled={currentPage === totalPages}
                            className="px-4 py-2 bg-white/10 text-white rounded-xl hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 border border-white/10"
                        >
                            Next
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Movie;