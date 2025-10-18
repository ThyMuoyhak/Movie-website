import { useState, useEffect } from 'react';

const Hero = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);

    const featuredMovies = [
        {
            title: "The Last Samurai",
            description: "An epic journey of honor, sacrifice, and redemption in feudal Japan. Witness the clash of ancient traditions with modern warfare in this cinematic masterpiece.",
            image: "https://images.unsplash.com/photo-1635805737707-575885ab0820?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
            year: "2024",
            genre: "Action • Drama • Epic",
            rating: "4.8",
            duration: "2h 28m",
            tags: ["Epic", "Historical", "Action-Packed"]
        },
        {
            title: "Cosmic Odyssey",
            description: "A thrilling space adventure across uncharted galaxies and unknown civilizations. Explore the final frontier in this visually stunning sci-fi spectacle.",
            image: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2071&q=80",
            year: "2024",
            genre: "Sci-Fi • Adventure • Mystery",
            rating: "4.9",
            duration: "2h 45m",
            tags: ["Space", "Adventure", "Visual Spectacle"]
        },
        {
            title: "Midnight in Paris",
            description: "A romantic mystery that unfolds in the magical streets of Paris at night. Where every corner holds a secret and every moment is a memory.",
            image: "https://images.unsplash.com/photo-1489599809505-fc6acc3a1b14?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
            year: "2024",
            genre: "Romance • Mystery • Drama",
            rating: "4.7",
            duration: "2h 15m",
            tags: ["Romantic", "Mysterious", "Paris"]
        }
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % featuredMovies.length);
        }, 6000);
        return () => clearInterval(interval);
    }, []);

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % featuredMovies.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + featuredMovies.length) % featuredMovies.length);
    };

    return (
        <section className="relative h-screen overflow-hidden">
            {/* Background Slideshow with Parallax Effect */}
            <div className="absolute inset-0">
                {featuredMovies.map((movie, index) => (
                    <div
                        key={index}
                        className={`absolute inset-0 transition-all duration-1000 transform ${
                            index === currentSlide 
                                ? 'opacity-100 scale-100' 
                                : 'opacity-0 scale-110'
                        }`}
                    >
                        <div
                            className="w-full h-full bg-cover bg-center bg-no-repeat transform scale-105"
                            style={{ backgroundImage: `url(${movie.image})` }}
                        >
                            {/* Enhanced Gradient Overlays */}
                            <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 via-gray-900/70 to-transparent"></div>
                            <div className="absolute inset-0 bg-gradient-to-l from-gray-900/50 to-transparent"></div>
                            <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/30 to-transparent"></div>
                            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-900/20 to-gray-900"></div>
                            
                            {/* Animated Light Effect */}
                            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 via-transparent to-cyan-500/5 animate-pulse"></div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Navigation Arrows */}
            <button 
                onClick={prevSlide}
                className="absolute left-6 top-1/2 transform -translate-y-1/2 z-20 bg-gray-900/50 hover:bg-gray-900/80 backdrop-blur-sm border border-gray-600 text-white p-4 rounded-2xl transition-all duration-300 hover:scale-110 hover:border-emerald-400 group"
            >
                <svg className="w-6 h-6 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
            </button>

            <button 
                onClick={nextSlide}
                className="absolute right-6 top-1/2 transform -translate-y-1/2 z-20 bg-gray-900/50 hover:bg-gray-900/80 backdrop-blur-sm border border-gray-600 text-white p-4 rounded-2xl transition-all duration-300 hover:scale-110 hover:border-cyan-400 group"
            >
                <svg className="w-6 h-6 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
            </button>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-6 h-full flex items-center">
                <div className="max-w-2xl">
                    {/* Movie Info with Enhanced Styling */}
                    <div className="mb-6 flex items-center space-x-4">
                        <span className="bg-gradient-to-r from-emerald-500 to-cyan-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                            NEW RELEASE
                        </span>
                        <span className="text-emerald-300 font-semibold text-lg">
                            {featuredMovies[currentSlide].year} • {featuredMovies[currentSlide].genre}
                        </span>
                    </div>

                    {/* Title with Gradient Text */}
                    <h1 className="text-6xl lg:text-7xl font-black text-white mb-6 leading-tight">
                        <span className="bg-gradient-to-r from-emerald-300 via-cyan-300 to-blue-300 bg-clip-text text-transparent">
                            {featuredMovies[currentSlide].title}
                        </span>
                    </h1>

                    {/* Description */}
                    <p className="text-xl text-gray-200 mb-8 leading-relaxed max-w-2xl font-light">
                        {featuredMovies[currentSlide].description}
                    </p>

                    {/* Meta Information */}
                    <div className="flex items-center space-x-8 mb-8">
                        {/* Rating */}
                        <div className="flex items-center space-x-2">
                            <div className="flex items-center space-x-1">
                                {[...Array(5)].map((_, i) => (
                                    <svg
                                        key={i}
                                        className={`w-6 h-6 ${
                                            i < Math.floor(parseFloat(featuredMovies[currentSlide].rating))
                                                ? 'text-yellow-400 fill-current drop-shadow-lg'
                                                : 'text-gray-500'
                                        }`}
                                        fill="currentColor"
                                        viewBox="0 0 20 20"
                                    >
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                ))}
                            </div>
                            <span className="text-white text-lg font-bold">
                                {featuredMovies[currentSlide].rating}/5
                            </span>
                        </div>

                        {/* Duration */}
                        <div className="flex items-center space-x-2 text-gray-300">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span className="font-medium">{featuredMovies[currentSlide].duration}</span>
                        </div>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-3 mb-8">
                        {featuredMovies[currentSlide].tags.map((tag, index) => (
                            <span
                                key={index}
                                className="bg-white/10 backdrop-blur-sm text-white/90 px-4 py-2 rounded-full text-sm font-medium border border-white/20 hover:bg-white/20 transition-all duration-300"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>

                    {/* Enhanced CTA Buttons */}
                    <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
                        <button 
                            onClick={() => setIsPlaying(true)}
                            className="group bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center space-x-3"
                        >
                            <div className="relative">
                                <svg className="w-6 h-6 transform group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                                </svg>
                                <div className="absolute inset-0 bg-white/20 rounded-full animate-ping opacity-0 group-hover:opacity-100"></div>
                            </div>
                            <span>Watch Trailer</span>
                        </button>
                        
                        <button className="group bg-gray-800/60 backdrop-blur-sm hover:bg-gray-700/60 text-white border border-gray-600 hover:border-cyan-400 px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center space-x-3">
                            <svg className="w-6 h-6 transform group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span>More Details</span>
                        </button>

                        <button className="group bg-transparent hover:bg-white/10 text-white border border-white/30 hover:border-white/50 px-6 py-4 rounded-2xl font-semibold transition-all duration-300 transform hover:-translate-y-1">
                            <svg className="w-6 h-6 transform group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* Enhanced Slide Indicators */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex space-x-3">
                {featuredMovies.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentSlide(index)}
                        className={`relative rounded-full transition-all duration-500 ${
                            index === currentSlide 
                                ? 'w-12 bg-gradient-to-r from-emerald-400 to-cyan-400' 
                                : 'w-3 bg-white/40 hover:bg-white/60'
                        } h-2`}
                    >
                        {index === currentSlide && (
                            <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full animate-pulse"></div>
                        )}
                    </button>
                ))}
            </div>

            {/* Enhanced Scroll Indicator */}
            <div className="absolute bottom-8 right-8 z-20">
                <div className="flex flex-col items-center space-y-3 text-white/70 group cursor-pointer">
                    <span className="text-sm font-medium group-hover:text-cyan-300 transition-colors">Explore More</span>
                    <div className="relative">
                        <div className="w-px h-16 bg-gradient-to-b from-emerald-400 via-cyan-400 to-transparent group-hover:from-emerald-300 group-hover:via-cyan-300 transition-all duration-300"></div>
                        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-cyan-400 rounded-full animate-bounce group-hover:bg-cyan-300"></div>
                    </div>
                </div>
            </div>

            {/* Bottom Gradient Enhancement */}
            <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-gray-900 via-gray-900/80 to-transparent z-10"></div>

            {/* Trailer Modal */}
            {isPlaying && (
                <div className="fixed inset-0 bg-black/95 backdrop-blur-sm z-50 flex items-center justify-center">
                    <div className="relative w-full max-w-4xl mx-4">
                        <button
                            onClick={() => setIsPlaying(false)}
                            className="absolute -top-12 right-0 text-white hover:text-cyan-400 transition-colors duration-300 text-lg font-semibold flex items-center space-x-2"
                        >
                            <span>Close</span>
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                        <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-2xl border border-gray-700">
                            <div className="aspect-w-16 aspect-h-9 bg-black">
                                <div className="w-full h-96 lg:h-[500px] bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                                    <div className="text-center">
                                        <div className="w-20 h-20 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                                            <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                                            </svg>
                                        </div>
                                        <p className="text-white text-lg font-semibold">Trailer Coming Soon</p>
                                        <p className="text-gray-400 mt-2">Experience the magic in theaters</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default Hero;