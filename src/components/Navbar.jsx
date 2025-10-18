import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const location = useLocation();

    const isActive = (path) => {
        if (path === '/') {
            return location.pathname === '/';
        }
        return location.pathname.startsWith(path);
    };

    const navItems = [
        { path: '/', label: 'Home', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
        { path: '/movies', label: 'Movies', icon: 'M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z' },
        { path: '/tv-series', label: 'TV Shows', icon: 'M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' },
        { path: '/trending', label: 'Trending', icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6' }
    ];

    return (
        <>
            <nav className="bg-gray-900/95 backdrop-blur-xl border-b border-gray-700 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        {/* Logo Section */}
                        <div className="flex items-center space-x-8">
                            <Link to="/" className="flex items-center space-x-3 group">
                                <div className="relative">
                                    <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/25 group-hover:shadow-cyan-500/40 transition-all duration-300 group-hover:scale-105">
                                        <span className="text-white font-bold text-lg">M</span>
                                    </div>
                                    <div className="absolute -inset-1 bg-gradient-to-r from-emerald-400 to-cyan-500 rounded-xl blur opacity-30 group-hover:opacity-50 transition duration-300"></div>
                                </div>
                                <div>
                                    <h1 className="text-2xl font-black bg-gradient-to-r from-emerald-300 to-cyan-400 bg-clip-text text-transparent">
                                        CineVerse
                                    </h1>
                                    <div className="h-0.5 w-full bg-gradient-to-r from-emerald-400 to-cyan-500 rounded-full mt-1"></div>
                                </div>
                            </Link>

                            {/* Desktop Navigation */}
                            <div className="hidden lg:flex items-center space-x-1">
                                {navItems.map((item) => (
                                    <Link
                                        key={item.path}
                                        to={item.path}
                                        className={`group relative flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-300 ${
                                            isActive(item.path)
                                                ? 'bg-gray-800/50 text-white shadow-lg'
                                                : 'text-gray-300 hover:text-white hover:bg-gray-800/30'
                                        }`}
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                                        </svg>
                                        <span className="font-semibold">{item.label}</span>
                                        {isActive(item.path) && (
                                            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-cyan-400 rounded-full"></div>
                                        )}
                                    </Link>
                                ))}
                            </div>
                        </div>

                        {/* Right Section */}
                        <div className="flex items-center space-x-3">
                            {/* Search Button */}
                            <button
                                onClick={() => setIsSearchOpen(true)}
                                className="hidden md:flex items-center space-x-2 bg-gray-800/50 hover:bg-gray-700/50 border border-gray-600 text-gray-300 hover:text-white px-4 py-2 rounded-xl transition-all duration-300 hover:shadow-lg"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                                <span className="text-sm font-medium">Search...</span>
                                <kbd className="text-xs bg-gray-700 px-2 py-1 rounded border border-gray-600">⌘K</kbd>
                            </button>

                            {/* Subscribe Button */}
                            <button className="hidden md:block bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white px-6 py-2 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300">
                                Get Premium
                            </button>

                            {/* User Profile */}
                            <div className="flex items-center space-x-3">
                                <div className="hidden sm:flex items-center space-x-3 bg-gray-800/50 hover:bg-gray-700/50 border border-gray-600 px-3 py-2 rounded-xl cursor-pointer transition-all duration-300 group">
                                    <div className="relative">
                                        <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-orange-500 rounded-lg flex items-center justify-center shadow-lg">
                                            <span className="text-white font-bold text-sm">U</span>
                                        </div>
                                        <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-400 border-2 border-gray-900 rounded-full"></div>
                                    </div>
                                    <div className="flex items-center space-x-1">
                                        <span className="text-white font-medium text-sm">User</span>
                                        <svg className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </div>
                                </div>

                                {/* Mobile Menu Button */}
                                <button
                                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                                    className="lg:hidden bg-gray-800/50 hover:bg-gray-700/50 border border-gray-600 p-2 rounded-xl text-gray-300 hover:text-white transition-all duration-300"
                                >
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="lg:hidden bg-gray-800/95 backdrop-blur-xl border-t border-gray-700">
                        <div className="px-4 py-4 space-y-2">
                            {/* Mobile Navigation Links */}
                            {navItems.map((item) => (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    onClick={() => setIsMenuOpen(false)}
                                    className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                                        isActive(item.path)
                                            ? 'bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 text-white border border-emerald-500/30'
                                            : 'text-gray-300 hover:text-white hover:bg-gray-700/50'
                                    }`}
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                                    </svg>
                                    <span className="font-semibold">{item.label}</span>
                                    {isActive(item.path) && (
                                        <div className="ml-auto w-2 h-2 bg-cyan-400 rounded-full"></div>
                                    )}
                                </Link>
                            ))}
                            
                            {/* Mobile Search */}
                            <div className="relative mt-4">
                                <input
                                    type="text"
                                    placeholder="Search movies and shows..."
                                    className="w-full bg-gray-700/50 border border-gray-600 text-white placeholder-gray-400 pl-10 pr-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                                />
                                <svg className="w-5 h-5 text-gray-400 absolute left-3 top-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </div>

                            {/* Mobile Subscribe Button */}
                            <button className="w-full bg-gradient-to-r from-emerald-500 to-cyan-500 text-white py-3.5 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 mt-2">
                                Get Premium
                            </button>
                        </div>
                    </div>
                )}
            </nav>

            {/* Search Modal */}
            {isSearchOpen && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-start justify-center pt-20">
                    <div className="w-full max-w-2xl mx-4">
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Search for movies, TV shows, actors..."
                                className="w-full bg-gray-800 border border-gray-600 text-white placeholder-gray-400 text-lg pl-12 pr-4 py-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent shadow-2xl"
                                autoFocus
                            />
                            <svg className="w-6 h-6 text-gray-400 absolute left-4 top-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                            <button
                                onClick={() => setIsSearchOpen(false)}
                                className="absolute right-4 top-4 text-gray-400 hover:text-white transition-colors"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                        
                        {/* Quick Search Suggestions */}
                        <div className="bg-gray-800 rounded-2xl mt-4 p-4 shadow-2xl">
                            <div className="flex space-x-2 mb-4">
                                {['Action', 'Comedy', 'Drama', '2024', 'Marvel', 'Netflix'].map((tag) => (
                                    <button key={tag} className="bg-gray-700 hover:bg-gray-600 text-gray-300 hover:text-white px-3 py-1 rounded-lg text-sm transition-colors">
                                        {tag}
                                    </button>
                                ))}
                            </div>
                            <p className="text-gray-400 text-sm">Press Enter to search</p>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default Navbar;