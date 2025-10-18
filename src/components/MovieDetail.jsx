import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const MovieDetail = () => {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);
    const [isTrailerPlaying, setIsTrailerPlaying] = useState(false);
    const [loading, setLoading] = useState(true);

    // Mock movie database - in real app, this would be an API call
    const moviesDatabase = [
        {
            id: 1,
            title: "Inception",
            year: "2010",
            rating: "4.8",
            duration: "2h 28m",
            genre: ["Action", "Sci-Fi", "Thriller"],
            director: "Christopher Nolan",
            cast: ["Leonardo DiCaprio", "Marion Cotillard", "Tom Hardy", "Ellen Page", "Cillian Murphy", "Michael Caine"],
            description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
            longDescription: "Dom Cobb is a skilled thief, the absolute best in the dangerous art of extraction, stealing valuable secrets from deep within the subconscious during the dream state, when the mind is at its most vulnerable. Cobb's rare ability has made him a coveted player in this treacherous new world of corporate espionage, but it has also made him an international fugitive and cost him everything he has ever loved. Now Cobb is being offered a chance at redemption. One last job could give him his life back but only if he can accomplish the impossible-inception.",
            image: "https://images.unsplash.com/photo-1635805737707-575885ab0820?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            trailer: "https://www.youtube.com/embed/YoHD9XEInc0",
            popularity: "98%"
        },
        {
            id: 2,
            title: "The Dark Knight",
            year: "2008",
            rating: "4.9",
            duration: "2h 32m",
            genre: ["Action", "Drama", "Crime"],
            director: "Christopher Nolan",
            cast: ["Christian Bale", "Heath Ledger", "Aaron Eckhart", "Michael Caine", "Gary Oldman", "Maggie Gyllenhaal"],
            description: "Batman faces the Joker, a criminal mastermind seeking to create chaos in Gotham City.",
            longDescription: "With the help of allies Lt. Jim Gordon and DA Harvey Dent, Batman has been able to keep a tight lid on crime in Gotham City. But when a vile young criminal calling himself the Joker suddenly throws the town into chaos, the caped Crusader begins to tread a fine line between heroism and vigilantism.",
            image: "https://images.unsplash.com/photo-1489599809505-fc6acc3a1b14?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            trailer: "https://www.youtube.com/embed/EXeTwQWrcwY",
            popularity: "99%"
        },
        {
            id: 3,
            title: "Interstellar",
            year: "2014",
            rating: "4.7",
            duration: "2h 49m",
            genre: ["Sci-Fi", "Drama", "Adventure"],
            director: "Christopher Nolan",
            cast: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain", "Michael Caine", "Matt Damon", "Casey Affleck"],
            description: "A team of explorers travel through a wormhole in search of a new home for humanity.",
            longDescription: "In Earth's future, a global crop blight and second Dust Bowl are slowly rendering the planet uninhabitable. Professor Brand, a brilliant NASA physicist, is working on plans to save mankind by transporting Earth's population to a new home via a wormhole.",
            image: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            trailer: "https://www.youtube.com/embed/zSWdZVtXT7E",
            popularity: "97%"
        },
        {
            id: 4,
            title: "The Shawshank Redemption",
            year: "1994",
            rating: "4.9",
            duration: "2h 22m",
            genre: ["Drama"],
            director: "Frank Darabont",
            cast: ["Tim Robbins", "Morgan Freeman", "Bob Gunton", "William Sadler", "Clancy Brown", "Gil Bellows"],
            description: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
            longDescription: "Andy Dufresne, a successful banker, is arrested for the murders of his wife and her lover, and is sentenced to life imprisonment at the Shawshank prison. He becomes the most unconventional prisoner.",
            image: "https://images.unsplash.com/photo-1489599809505-fc6acc3a1b14?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            trailer: "https://www.youtube.com/embed/6hB3S9bIaco",
            popularity: "99%"
        },
        {
            id: 5,
            title: "Avengers: Endgame",
            year: "2019",
            rating: "4.8",
            duration: "3h 1m",
            genre: ["Action", "Sci-Fi", "Adventure"],
            director: "Anthony & Joe Russo",
            cast: ["Robert Downey Jr.", "Chris Evans", "Mark Ruffalo", "Chris Hemsworth", "Scarlett Johansson", "Jeremy Renner"],
            description: "The Avengers take one final stand against Thanos in this epic conclusion to the Infinity Saga.",
            longDescription: "After the devastating events of Avengers: Infinity War, the universe is in ruins. With the help of remaining allies, the Avengers assemble once more in order to reverse Thanos' actions and restore balance to the universe.",
            image: "https://images.unsplash.com/photo-1635805737707-575885ab0820?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            trailer: "https://www.youtube.com/embed/TcMBFSGVi1c",
            popularity: "96%"
        },
        {
            id: 6,
            title: "The Godfather",
            year: "1972",
            rating: "4.9",
            duration: "2h 55m",
            genre: ["Drama", "Crime"],
            director: "Francis Ford Coppola",
            cast: ["Marlon Brando", "Al Pacino", "James Caan", "Robert Duvall", "Diane Keaton", "John Cazale"],
            description: "The aging patriarch of an organized crime dynasty transfers control to his reluctant son.",
            longDescription: "The Godfather follows Vito Corleone, Don of the Corleone family, as he passes the mantel to his unwilling son, Michael. Spanning the years 1945 to 1955, the story chronicles the family under the patriarch Vito.",
            image: "https://images.unsplash.com/photo-1489599809505-fc6acc3a1b14?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            trailer: "https://www.youtube.com/embed/UaVTIH8mujA",
            popularity: "98%"
        },
        {
            id: 7,
            title: "Pulp Fiction",
            year: "1994",
            rating: "4.7",
            duration: "2h 34m",
            genre: ["Drama", "Crime"],
            director: "Quentin Tarantino",
            cast: ["John Travolta", "Uma Thurman", "Samuel L. Jackson", "Bruce Willis", "Ving Rhames", "Harvey Keitel"],
            description: "The lives of two mob hitmen, a boxer, and a pair of diner bandits intertwine in four tales of violence and redemption.",
            longDescription: "Jules Winnfield and Vincent Vega are two hit men who are out to retrieve a suitcase stolen from their employer, mob boss Marsellus Wallace. Wallace has also asked Vincent to take his wife out a few days later when Wallace himself will be out of town.",
            image: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            trailer: "https://www.youtube.com/embed/s7EdQ4FqbhY",
            popularity: "95%"
        },
        {
            id: 8,
            title: "The Matrix",
            year: "1999",
            rating: "4.8",
            duration: "2h 16m",
            genre: ["Action", "Sci-Fi"],
            director: "The Wachowskis",
            cast: ["Keanu Reeves", "Laurence Fishburne", "Carrie-Anne Moss", "Hugo Weaving", "Joe Pantoliano", "Gloria Foster"],
            description: "A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.",
            longDescription: "Thomas Anderson, a computer programmer, is led to fight an underground war against powerful computers who have constructed his entire reality with a system called the Matrix.",
            image: "https://images.unsplash.com/photo-1635805737707-575885ab0820?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            trailer: "https://www.youtube.com/embed/vKQi3bBA1y8",
            popularity: "97%"
        }
    ];

    const similarMovies = moviesDatabase.filter(m => m.id !== parseInt(id)).slice(0, 3);

    useEffect(() => {
        // Simulate API call
        const fetchMovie = () => {
            setLoading(true);
            const foundMovie = moviesDatabase.find(m => m.id === parseInt(id));
            
            setTimeout(() => {
                setMovie(foundMovie);
                setLoading(false);
            }, 500); // Simulate loading delay
        };

        fetchMovie();
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black flex items-center justify-center">
                <div className="text-center">
                    <div className="w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-white text-xl">Loading movie details...</p>
                </div>
            </div>
        );
    }

    if (!movie) {
        return (
            <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-3xl font-bold text-white mb-4">Movie Not Found</h2>
                    <p className="text-gray-400 mb-6">The movie you're looking for doesn't exist.</p>
                    <Link
                        to="/"
                        className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-6 py-3 rounded-xl hover:shadow-lg hover:shadow-cyan-500/30 transition-all duration-300"
                    >
                        Back to Home
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black">
            {/* Hero Section */}
            <div className="relative h-96 lg:h-screen/80 overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                    style={{ backgroundImage: `url(${movie.image})` }}
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent"></div>
                </div>

                {/* Back Button */}
                <div className="relative z-10 pt-8 px-6">
                    <Link
                        to="/"
                        className="inline-flex items-center space-x-2 text-white bg-black/50 backdrop-blur-sm px-4 py-2 rounded-xl hover:bg-black/70 transition-all duration-300 border border-white/20"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        <span>Back to Home</span>
                    </Link>
                </div>

                {/* Movie Info */}
                <div className="relative z-10 container mx-auto px-6 h-full flex items-end pb-16">
                    <div className="max-w-4xl">
                        <div className="flex items-center space-x-4 mb-4">
                            <span className="text-cyan-400 font-semibold text-lg">{movie.year}</span>
                            <span className="text-white">•</span>
                            <span className="text-white font-semibold">{movie.duration}</span>
                            <span className="text-white">•</span>
                            <div className="flex items-center space-x-1">
                                <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                                <span className="text-white font-semibold">{movie.rating}</span>
                            </div>
                        </div>

                        <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6">{movie.title}</h1>
                        
                        <div className="flex flex-wrap gap-2 mb-6">
                            {movie.genre.map((genre, index) => (
                                <span
                                    key={index}
                                    className="px-4 py-2 bg-cyan-500/20 text-cyan-400 rounded-full text-sm font-medium border border-cyan-500/30"
                                >
                                    {genre}
                                </span>
                            ))}
                        </div>

                        <p className="text-xl text-gray-300 mb-8 max-w-3xl">{movie.description}</p>

                        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
                            <button 
                                onClick={() => setIsTrailerPlaying(true)}
                                className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-2xl hover:shadow-cyan-500/30 transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center space-x-3"
                            >
                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                                </svg>
                                <span>Watch Trailer</span>
                            </button>
                            
                            <button className="bg-white/10 backdrop-blur-sm text-white border border-white/20 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center space-x-3">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                </svg>
                                <span>Add to Favorites</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Trailer Modal */}
            {isTrailerPlaying && (
                <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
                    <div className="relative w-full max-w-4xl">
                        <button
                            onClick={() => setIsTrailerPlaying(false)}
                            className="absolute -top-12 right-0 text-white text-lg hover:text-cyan-400 transition-colors duration-300"
                        >
                            Close
                        </button>
                        <div className="aspect-w-16 aspect-h-9 bg-black rounded-xl overflow-hidden">
                            <iframe
                                src={movie.trailer}
                                className="w-full h-96 lg:h-[500px]"
                                allowFullScreen
                                title="Movie Trailer"
                            ></iframe>
                        </div>
                    </div>
                </div>
            )}

            {/* Movie Details */}
            <div className="container mx-auto px-6 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Main Content */}
                    <div className="lg:col-span-2">
                        <h2 className="text-3xl font-bold text-white mb-6">Synopsis</h2>
                        <p className="text-gray-300 text-lg leading-relaxed mb-12">
                            {movie.longDescription}
                        </p>

                        <h2 className="text-3xl font-bold text-white mb-6">Cast</h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
                            {movie.cast.map((actor, index) => (
                                <div key={index} className="text-center group">
                                    <div className="w-20 h-20 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full mx-auto mb-3 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                        <span className="text-white font-bold text-lg">
                                            {actor.split(' ').map(n => n[0]).join('')}
                                        </span>
                                    </div>
                                    <p className="text-white font-medium">{actor}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-8">
                        <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                            <h3 className="text-xl font-bold text-white mb-4">Movie Details</h3>
                            <div className="space-y-4">
                                <div>
                                    <p className="text-gray-400 text-sm">Director</p>
                                    <p className="text-white font-medium">{movie.director}</p>
                                </div>
                                <div>
                                    <p className="text-gray-400 text-sm">Release Year</p>
                                    <p className="text-white font-medium">{movie.year}</p>
                                </div>
                                <div>
                                    <p className="text-gray-400 text-sm">Duration</p>
                                    <p className="text-white font-medium">{movie.duration}</p>
                                </div>
                                <div>
                                    <p className="text-gray-400 text-sm">Rating</p>
                                    <div className="flex items-center space-x-1">
                                        <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                        </svg>
                                        <span className="text-white font-medium">{movie.rating}/5</span>
                                    </div>
                                </div>
                                <div>
                                    <p className="text-gray-400 text-sm">Popularity</p>
                                    <p className="text-green-400 font-medium">{movie.popularity}</p>
                                </div>
                            </div>
                        </div>

                        {/* Similar Movies */}
                        <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                            <h3 className="text-xl font-bold text-white mb-4">Similar Movies</h3>
                            <div className="space-y-4">
                                {similarMovies.map((similarMovie) => (
                                    <Link
                                        key={similarMovie.id}
                                        to={`/movie/${similarMovie.id}`}
                                        className="flex items-center space-x-4 group hover:bg-white/5 p-3 rounded-xl transition-all duration-300"
                                    >
                                        <img
                                            src={similarMovie.image}
                                            alt={similarMovie.title}
                                            className="w-16 h-20 object-cover rounded-lg group-hover:scale-105 transition-transform duration-300"
                                        />
                                        <div>
                                            <p className="text-white font-medium group-hover:text-cyan-400 transition-colors duration-300">
                                                {similarMovie.title}
                                            </p>
                                            <p className="text-gray-400 text-sm">{similarMovie.year}</p>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MovieDetail;