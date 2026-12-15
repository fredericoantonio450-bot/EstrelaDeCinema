
import type { Movie } from "../types/movie";

type MovieCardProps = {
    movie: Movie;
    onClick: () => void;
};

function MovieCard({movie, onClick} : MovieCardProps){
    return (

        <article className="movie-card" onClick={onClick} role="button" tabIndex={0}>
            <div className="movie-poster" 
            style={{ 

                backgroundImage: `url(${movie.poster})`,
                backgroundColor: "#18181b"
                
                }}>


                <span className="poster-badge">
                    DESTAQUE
                </span>

                <div className="poster-overlay">
                    <span>Ver detalhes</span>
                </div>

            </div>
                <div className="movie-information">

                    <h3>{movie.title}</h3>

                    <div className="movie-details">

                        <span>{movie.year}</span>

                        <span className="movie-rating">
                           ★{movie.rating}
                        </span>
                    </div>
                </div>
        </article>
    );
}

export default MovieCard;