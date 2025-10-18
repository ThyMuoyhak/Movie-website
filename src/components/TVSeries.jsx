import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const TVSeries = () => {
    const [activeCategory, setActiveCategory] = useState('all');
    const [sortBy, setSortBy] = useState('popularity');
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const seriesPerPage = 12;

    const categories = [
        { id: 'all', name: 'All Series' },
        { id: 'drama', name: 'Drama' },
        { id: 'comedy', name: 'Comedy' },
        { id: 'sci-fi', name: 'Sci-Fi' },
        { id: 'action', name: 'Action' },
        { id: 'thriller', name: 'Thriller' },
        { id: 'fantasy', name: 'Fantasy' },
        { id: 'crime', name: 'Crime' },
        { id: 'romance', name: 'Romance' },
        { id: 'animation', name: 'Animation' }
    ];

    const sortOptions = [
        { id: 'popularity', name: 'Most Popular' },
        { id: 'rating', name: 'Highest Rated' },
        { id: 'newest', name: 'Newest First' },
        { id: 'oldest', name: 'Oldest First' },
        { id: 'title', name: 'Title A-Z' }
    ];

    const tvSeries = [
        {
            id: 1,
            title: "Stranger Things",
            year: "2016-2024",
            rating: "4.8",
            seasons: "4",
            genre: ["Drama", "Fantasy", "Horror"],
            image: "https://images.unsplash.com/photo-1635805737707-575885ab0820?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            popularity: "98%",
            description: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments."
        },
        {
            id: 2,
            title: "Breaking Bad",
            year: "2008-2013",
            rating: "4.9",
            seasons: "5",
            genre: ["Crime", "Drama", "Thriller"],
            image: "https://images.unsplash.com/photo-1489599809505-fc6acc3a1b14?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            popularity: "99%",
            description: "A high school chemistry teacher turned meth maker carries a fatal diagnosis."
        },
        {
            id: 3,
            title: "The Mandalorian",
            year: "2019-Present",
            rating: "4.7",
            seasons: "3",
            genre: ["Action", "Adventure", "Sci-Fi"],
            image: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            popularity: "96%",
            description: "The travels of a lone bounty hunter in the outer reaches of the galaxy."
        },
        {
            id: 4,
            title: "Game of Thrones",
            year: "2011-2019",
            rating: "4.6",
            seasons: "8",
            genre: ["Action", "Adventure", "Drama"],
            image: "https://images.unsplash.com/photo-1489599809505-fc6acc3a1b14?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            popularity: "97%",
            description: "Nine noble families fight for control over the lands of Westeros."
        },
        {
            id: 5,
            title: "The Crown",
            year: "2016-2023",
            rating: "4.5",
            seasons: "6",
            genre: ["Drama", "History"],
            image: "https://images.unsplash.com/photo-1635805737707-575885ab0820?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            popularity: "94%",
            description: "Follows the political rivalries and romance of Queen Elizabeth II's reign."
        },
        {
            id: 6,
            title: "The Witcher",
            year: "2019-Present",
            rating: "4.4",
            seasons: "3",
            genre: ["Action", "Adventure", "Drama"],
            image: "https://images.unsplash.com/photo-1489599809505-fc6acc3a1b14?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            popularity: "95%",
            description: "Geralt of Rivia, a mutated monster-hunter for hire, journeys toward his destiny."
        },
        {
            id: 7,
            title: "Friends",
            year: "1994-2004",
            rating: "4.8",
            seasons: "10",
            genre: ["Comedy", "Romance"],
            image: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            popularity: "98%",
            description: "Follows the personal and professional lives of six twenty to thirty-something-year-old friends."
        },
        {
            id: 8,
            title: "The Office",
            year: "2005-2013",
            rating: "4.7",
            seasons: "9",
            genre: ["Comedy"],
            image: "https://images.unsplash.com/photo-1635805737707-575885ab0820?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            popularity: "97%",
            description: "A mockumentary on a group of typical office workers, where the workday consists of ego clashes."
        },
        {
            id: 9,
            title: "Black Mirror",
            year: "2011-Present",
            rating: "4.3",
            seasons: "6",
            genre: ["Drama", "Sci-Fi", "Thriller"],
            image: "https://images.unsplash.com/photo-1489599809505-fc6acc3a1b14?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            popularity: "93%",
            description: "An anthology series exploring a twisted, high-tech multiverse where humanity's greatest innovations."
        },
        {
            id: 10,
            title: "Money Heist",
            year: "2017-2021",
            rating: "4.4",
            seasons: "5",
            genre: ["Action", "Crime", "Mystery"],
            image: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            popularity: "96%",
            description: "An unusual group of robbers attempt to carry out the most perfect robbery in Spanish history."
        },
        {
            id: 11,
            title: "The Big Bang Theory",
            year: "2007-2019",
            rating: "4.2",
            seasons: "12",
            genre: ["Comedy", "Romance"],
            image: "https://images.unsplash.com/photo-1635805737707-575885ab0820?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            popularity: "92%",
            description: "A woman who moves into an apartment across the hall from two brilliant but socially awkward physicists."
        },
        {
            id: 12,
            title: "Westworld",
            year: "2016-2022",
            rating: "4.1",
            seasons: "4",
            genre: ["Drama", "Mystery", "Sci-Fi"],
            image: "https://images.unsplash.com/photo-1489599809505-fc6acc3a1b14?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            popularity: "91%",
            description: "Set at the intersection of the near future and the reimagined past, explore a world in which every human appetite can be indulged."
        },
        {
            id: 13,
            title: "The Boys",
            year: "2019-Present",
            rating: "4.6",
            seasons: "4",
            genre: ["Action", "Comedy", "Crime"],
            image: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            popularity: "95%",
            description: "A group of vigilantes set out to take down corrupt superheroes who abuse their superpowers."
        },
        {
            id: 14,
            title: "Rick and Morty",
            year: "2013-Present",
            rating: "4.5",
            seasons: "7",
            genre: ["Animation", "Adventure", "Comedy"],
            image: "https://images.unsplash.com/photo-1635805737707-575885ab0820?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            popularity: "94%",
            description: "An animated series that follows the exploits of a super scientist and his not-so-bright grandson."
        },
        {
            id: 15,
            title: "The Queen's Gambit",
            year: "2020",
            rating: "4.7",
            seasons: "1",
            genre: ["Drama"],
            image: "https://images.unsplash.com/photo-1489599809505-fc6acc3a1b14?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            popularity: "97%",
            description: "Orphaned at the tender age of nine, prodigious introvert Beth Harmon discovers and masters the game of chess."
        },
        {
            id: 16,
            title: "Wednesday",
            year: "2022-Present",
            rating: "4.3",
            seasons: "1",
            genre: ["Comedy", "Crime", "Fantasy"],
            image: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            popularity: "96%",
            description: "Follows Wednesday Addams' years as a student, when she attempts to master her emerging psychic ability."
        }
    ];

    // Filter and sort TV series
    const filteredAndSortedSeries = tvSeries
        .filter(series => {
            const matchesCategory = activeCategory === 'all' || series.genre.includes(activeCategory);
            const matchesSearch = series.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                series.description.toLowerCase().includes(searchTerm.toLowerCase());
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
    const indexOfLastSeries = currentPage * seriesPerPage;
    const indexOfFirstSeries = indexOfLastSeries - seriesPerPage;
    const currentSeries = filteredAndSortedSeries.slice(indexOfFirstSeries, indexOfLastSeries);
    const totalPages = Math.ceil(filteredAndSortedSeries.length / seriesPerPage);

    useEffect(() => {
        setCurrentPage(1); // Reset to first page when filters change
    }, [activeCategory, searchTerm, sortBy]);

    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black pt-20">
            <div className="container mx-auto px-6 py-12">
                {/* Page Header */}
                <div className="text-center mb-12">
                    <h1 className="text-6xl font-bold text-white mb-6">
                        TV <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Series</span>
                    </h1>
                    <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                        Discover binge-worthy TV series across all genres. From epic dramas to hilarious comedies, find your next favorite show.
                    </p>
                </div>

                {/* Search and Filter Bar */}
                <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-white/10 mb-8">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Search Input */}
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Search TV series..."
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
                                Showing <span className="text-white font-semibold">{currentSeries.length}</span> of{' '}
                                <span className="text-white font-semibold">{filteredAndSortedSeries.length}</span> series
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

                {/* TV Series Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-12">
                    {currentSeries.map((series) => (
                        <div
                            key={series.id}
                            className="group relative bg-gray-800 rounded-2xl overflow-hidden hover:transform hover:scale-105 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/20"
                        >
                            {/* Series Image */}
                            <div className="relative overflow-hidden">
                                <img
                                    src={series.image}
                                    alt={series.title}
                                    className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                
                                {/* Overlay Gradient */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                
                                {/* Popularity Badge */}
                                <div className="absolute top-4 right-4 bg-gradient-to-r from-green-400 to-cyan-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                                    {series.popularity}
                                </div>

                                {/* Seasons Badge */}
                                <div className="absolute top-4 left-4 bg-purple-500/90 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                                    {series.seasons} Season{parseInt(series.seasons) > 1 ? 's' : ''}
                                </div>
                                
                                {/* Quick Actions */}
                                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                                    <button className="bg-cyan-500 text-white p-3 rounded-full hover:bg-cyan-600 transition-colors duration-300 shadow-lg">
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                                        </svg>
                                    </button>
                                    <button className="bg-white/20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/30 transition-colors duration-300 border border-white/20">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                        </svg>
                                    </button>
                                </div>
                            </div>

                            {/* Series Info */}
                            <div className="p-6">
                                {/* Title and Year */}
                                <div className="flex items-start justify-between mb-3">
                                    <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors duration-300 line-clamp-1">
                                        {series.title}
                                    </h3>
                                    <span className="text-cyan-400 font-semibold text-sm bg-cyan-400/10 px-2 py-1 rounded flex-shrink-0 ml-2">
                                        {series.year}
                                    </span>
                                </div>

                                {/* Description */}
                                <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                                    {series.description}
                                </p>

                                {/* Meta Info */}
                                <div className="flex items-center justify-between text-gray-400 text-sm mb-4">
                                    <span>{series.seasons} Season{parseInt(series.seasons) > 1 ? 's' : ''}</span>
                                    <div className="flex items-center space-x-1">
                                        <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                        </svg>
                                        <span>{series.rating}</span>
                                    </div>
                                </div>

                                {/* Genres */}
                                <div className="flex flex-wrap gap-2">
                                    {series.genre.slice(0, 2).map((genre, index) => (
                                        <span
                                            key={index}
                                            className="px-2 py-1 bg-white/10 text-gray-300 rounded-full text-xs font-medium border border-white/10"
                                        >
                                            {genre}
                                        </span>
                                    ))}
                                    {series.genre.length > 2 && (
                                        <span className="px-2 py-1 bg-white/10 text-gray-300 rounded-full text-xs font-medium border border-white/10">
                                            +{series.genre.length - 2}
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* No Results Message */}
                {currentSeries.length === 0 && (
                    <div className="text-center py-16">
                        <div className="w-24 h-24 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6">
                            <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-2">No TV series found</h3>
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

export default TVSeries;