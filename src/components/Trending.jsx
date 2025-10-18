import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Trending = () => {
    const [activeTab, setActiveTab] = useState('all');
    const [timeRange, setTimeRange] = useState('week');

    const timeRanges = [
        { id: 'day', name: 'Today' },
        { id: 'week', name: 'This Week' },
        { id: 'month', name: 'This Month' }
    ];

    const tabs = [
        { id: 'all', name: 'All Trending' },
        { id: 'movies', name: 'Movies' },
        { id: 'tv', name: 'TV Series' }
    ];

    const trendingContent = [
        // Trending Movies
        {
            id: 1,
            title: "Dune: Part Two",
            year: "2024",
            rating: "4.8",
            duration: "2h 46m",
            type: "movie",
            genre: ["Sci-Fi", "Adventure"],
            image: "https://images.unsplash.com/photo-1635805737707-575885ab0820?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            popularity: "99%",
            trend: "up",
            description: "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.",
            weeksTrending: 3
        },
        {
            id: 2,
            title: "Oppenheimer",
            year: "2023",
            rating: "4.7",
            duration: "3h 0m",
            type: "movie",
            genre: ["Biography", "Drama", "History"],
            image: "https://images.unsplash.com/photo-1489599809505-fc6acc3a1b14?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            popularity: "98%",
            trend: "up",
            description: "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.",
            weeksTrending: 8
        },
        {
            id: 3,
            title: "Poor Things",
            year: "2023",
            rating: "4.5",
            duration: "2h 21m",
            type: "movie",
            genre: ["Comedy", "Drama", "Romance"],
            image: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            popularity: "96%",
            trend: "up",
            description: "The incredible tale of the fantastical evolution of Bella Baxter, a young woman brought back to life by a brilliant scientist.",
            weeksTrending: 5
        },
        {
            id: 4,
            title: "The Batman",
            year: "2022",
            rating: "4.4",
            duration: "2h 56m",
            type: "movie",
            genre: ["Action", "Crime", "Drama"],
            image: "https://images.unsplash.com/photo-1489599809505-fc6acc3a1b14?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            popularity: "95%",
            trend: "down",
            description: "When a sadistic serial killer begins murdering key political figures in Gotham, Batman is forced to investigate.",
            weeksTrending: 12
        },

        // Trending TV Series
        {
            id: 5,
            title: "Shōgun",
            year: "2024",
            rating: "4.9",
            seasons: "1",
            type: "tv",
            genre: ["Drama", "Action", "Adventure"],
            image: "https://images.unsplash.com/photo-1635805737707-575885ab0820?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            popularity: "98%",
            trend: "up",
            description: "When a mysterious European ship is found marooned in a nearby fishing village, Lord Yoshii Toranaga discovers secrets.",
            weeksTrending: 2
        },
        {
            id: 6,
            title: "The Last of Us",
            year: "2023",
            rating: "4.8",
            seasons: "1",
            type: "tv",
            genre: ["Action", "Adventure", "Drama"],
            image: "https://images.unsplash.com/photo-1489599809505-fc6acc3a1b14?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            popularity: "97%",
            trend: "steady",
            description: "After a global pandemic destroys civilization, a hardened survivor takes charge of a 14-year-old girl who may be humanity's last hope.",
            weeksTrending: 15
        },
        {
            id: 7,
            title: "Fallout",
            year: "2024",
            rating: "4.6",
            seasons: "1",
            type: "tv",
            genre: ["Action", "Adventure", "Sci-Fi"],
            image: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            popularity: "96%",
            trend: "up",
            description: "In a future, post-apocalyptic Los Angeles brought about by nuclear decimation, citizens must live in underground bunkers.",
            weeksTrending: 1
        },
        {
            id: 8,
            title: "House of the Dragon",
            year: "2022",
            rating: "4.7",
            seasons: "1",
            type: "tv",
            genre: ["Action", "Adventure", "Drama"],
            image: "https://images.unsplash.com/photo-1489599809505-fc6acc3a1b14?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            popularity: "95%",
            trend: "down",
            description: "The reign of House Targaryen begins. This series follows the beginning of the end of House Targaryen.",
            weeksTrending: 20
        },
        {
            id: 9,
            title: "True Detective: Night Country",
            year: "2024",
            rating: "4.4",
            seasons: "4",
            type: "tv",
            genre: ["Crime", "Drama", "Mystery"],
            image: "https://images.unsplash.com/photo-1635805737707-575885ab0820?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            popularity: "94%",
            trend: "up",
            description: "Detectives investigate the disappearance of eight men from a research station in Alaska.",
            weeksTrending: 4
        },
        {
            id: 10,
            title: "Avatar: The Last Airbender",
            year: "2024",
            rating: "4.3",
            seasons: "1",
            type: "tv",
            genre: ["Action", "Adventure", "Fantasy"],
            image: "https://images.unsplash.com/photo-1489599809505-fc6acc3a1b14?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            popularity: "93%",
            trend: "steady",
            description: "A young boy known as the Avatar must master the four elemental powers to save a world at war.",
            weeksTrending: 3
        },
        {
            id: 11,
            title: "Killers of the Flower Moon",
            year: "2023",
            rating: "4.6",
            duration: "3h 26m",
            type: "movie",
            genre: ["Crime", "Drama", "History"],
            image: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            popularity: "97%",
            trend: "steady",
            description: "When oil is discovered in 1920s Oklahoma under Osage Nation land, the Osage people are murdered one by one.",
            weeksTrending: 6
        },
        {
            id: 12,
            title: "The Bear",
            year: "2022",
            rating: "4.8",
            seasons: "3",
            type: "tv",
            genre: ["Comedy", "Drama"],
            image: "https://images.unsplash.com/photo-1635805737707-575885ab0820?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            popularity: "96%",
            trend: "up",
            description: "A young chef from the fine dining world comes home to Chicago to run his family's sandwich shop.",
            weeksTrending: 18
        }
    ];

    const filteredContent = trendingContent.filter(item => {
        if (activeTab === 'all') return true;
        if (activeTab === 'movies') return item.type === 'movie';
        if (activeTab === 'tv') return item.type === 'tv';
        return true;
    });

    const getTrendIcon = (trend) => {
        switch (trend) {
            case 'up':
                return (
                    <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
                    </svg>
                );
            case 'down':
                return (
                    <svg className="w-4 h-4 text-red-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M14.707 10.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 12.586V5a1 1 0 012 0v7.586l2.293-2.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                );
            case 'steady':
                return (
                    <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM7 9a1 1 0 000 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
                    </svg>
                );
            default:
                return null;
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black pt-20">
            <div className="container mx-auto px-6 py-12">
                {/* Page Header */}
                <div className="text-center mb-12">
                    <h1 className="text-6xl font-bold text-white mb-6">
                        <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Trending</span> Now
                    </h1>
                    <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                        Discover what everyone is watching right now. Stay up to date with the most popular movies and TV series.
                    </p>
                </div>

                {/* Time Range Filters */}
                <div className="flex flex-wrap justify-center gap-4 mb-8">
                    {timeRanges.map((range) => (
                        <button
                            key={range.id}
                            onClick={() => setTimeRange(range.id)}
                            className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:-translate-y-0.5 ${
                                timeRange === range.id
                                    ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/30'
                                    : 'bg-white/10 text-gray-300 hover:bg-white/20 border border-white/10'
                            }`}
                        >
                            {range.name}
                        </button>
                    ))}
                </div>

                {/* Content Type Tabs */}
                <div className="flex justify-center mb-12">
                    <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-2 border border-white/10">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                                    activeTab === tab.id
                                        ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg'
                                        : 'text-gray-300 hover:text-white'
                                }`}
                            >
                                {tab.name}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Trending Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {filteredContent.map((item, index) => (
                        <div
                            key={item.id}
                            className="group relative bg-gray-800 rounded-2xl overflow-hidden hover:transform hover:scale-105 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/20"
                        >
                            {/* Trending Badge */}
                            <div className="absolute top-4 left-4 z-10">
                                <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg flex items-center space-x-1">
                                    <span>#{index + 1}</span>
                                    {getTrendIcon(item.trend)}
                                </div>
                            </div>

                            {/* Content Image */}
                            <div className="relative overflow-hidden">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                
                                {/* Overlay Gradient */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                
                                {/* Type Badge */}
                                <div className="absolute top-4 right-4 bg-cyan-500/90 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                                    {item.type === 'movie' ? 'Movie' : 'TV Series'}
                                </div>

                                {/* Weeks Trending */}
                                <div className="absolute bottom-4 left-4 bg-purple-500/90 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                                    {item.weeksTrending} week{item.weeksTrending > 1 ? 's' : ''}
                                </div>
                                
                                {/* Quick Actions */}
                                <div className="absolute bottom-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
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

                            {/* Content Info */}
                            <div className="p-6">
                                {/* Title and Year */}
                                <div className="flex items-start justify-between mb-3">
                                    <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors duration-300 line-clamp-1">
                                        {item.title}
                                    </h3>
                                    <span className="text-cyan-400 font-semibold text-sm bg-cyan-400/10 px-2 py-1 rounded flex-shrink-0 ml-2">
                                        {item.year}
                                    </span>
                                </div>

                                {/* Description */}
                                <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                                    {item.description}
                                </p>

                                {/* Meta Info */}
                                <div className="flex items-center justify-between text-gray-400 text-sm mb-4">
                                    <span>
                                        {item.type === 'movie' ? item.duration : `${item.seasons} Season${parseInt(item.seasons) > 1 ? 's' : ''}`}
                                    </span>
                                    <div className="flex items-center space-x-1">
                                        <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                        </svg>
                                        <span>{item.rating}</span>
                                    </div>
                                </div>

                                {/* Genres and Popularity */}
                                <div className="flex items-center justify-between">
                                    <div className="flex flex-wrap gap-2">
                                        {item.genre.slice(0, 2).map((genre, index) => (
                                            <span
                                                key={index}
                                                className="px-2 py-1 bg-white/10 text-gray-300 rounded-full text-xs font-medium border border-white/10"
                                            >
                                                {genre}
                                            </span>
                                        ))}
                                    </div>
                                    <span className="text-green-400 font-semibold text-sm">
                                        {item.popularity}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* View More Button */}
                <div className="text-center mt-12">
                    <button className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-2xl hover:shadow-cyan-500/30 transition-all duration-300 transform hover:-translate-y-1">
                        Load More Trending
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Trending;