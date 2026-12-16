import { useEffect, useState } from "react";
import MovieCard from "./MovieCard";
import {ArrowRight} from "lucide-react";
import type { Movie } from "../types/movie";


// Propriedades recebidas pelo componente
type MovieSectionProps = {
    title: string;
    movies: Movie[];
    
};

function MovieSection({title, movies } : MovieSectionProps){

    const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedGenre, setSelectedGenre] = useState("Todos");
    const [sortOrder, setSortOrder] = useState("default");

    const [currentPage, setCurrentPage] = useState(1);

    const moviesPerPage = 8;
    
    const genres = [
        "Todos",
        ...Array.from(
            new Set(
                movies.flatMap((movie) => 
                movie.genre.split(",").map((genre) => genre.trim())
                )
            )
        )
    ];

    const filteredMovies = movies.filter((movie) => {
        
        const matchesTitle = movie.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

        const movieGenres = movie.genre
        .split(",")
        .map((genre) => genre.trim());

        const matchesGenre = selectedGenre === "Todos" || movieGenres.includes(selectedGenre);

        return matchesTitle && matchesGenre;
    });

    const sortedMovies = [...filteredMovies].sort((a, b) => {

        switch (sortOrder){

            case "rating":
            return b.rating - a.rating;

            case "year": 
            return b.year - a.year;

            case "title": 
            return a.title.localeCompare(b.title, "pt-BR");

            default: 
            return 0;
        }
    })

    // Calcula a quantidade total de páginas
    const totalPages = Math.ceil(sortedMovies.length / moviesPerPage)

    // Calcula os índices dos filmes da página atual
    const indexOfFLastMovie = currentPage * moviesPerPage;
    const indexOfFirstMovie = indexOfFLastMovie - moviesPerPage;

    // Seleciona somente os filmes da página atual
    const currentMovies = sortedMovies.slice(
        indexOfFirstMovie,
        indexOfFLastMovie
    );
    
    // Volta para a primeira página quando os filtros mudarem
    useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm, selectedGenre, sortOrder]);

    return (

      <section className="movie-section" id="catalogo">

        <div className="section-heading">
            <h2>{title}</h2>
            <span>Explorar catálogo <ArrowRight /></span>
        </div>

        {/* Pesquisa de filmes */}
        <div className="catalog-controls">

            <input 
            type="search" 
            className="movie-search" 
            placeholder="Buscar filme pelo título" 
            value={searchTerm} 
            onChange={(event) => setSearchTerm(event.target.value)} />

        <div className="sort-control">
            <label htmlFor="movie-sort">Ordenar por:</label>
            
            <select 
            id="movie-sort"
            value={sortOrder}
            onChange={(event) => setSortOrder(event.currentTarget.value)}
            >
                <option value="default">Padrão</option>
                <option value="rating">Melhor avaliação</option>
                <option value="year">Mais recentes</option>
                <option value="title">Ordem alfabética</option>
            </select>
        </div>

        {/* Filtro por gênero */}

        <div className="genre-filters">

            {genres.map((genre) => (
                <button
                key={genre}
                className={
                    selectedGenre === genre ? "genre-filter active" : "genre-filter"
                }
                onClick={() => setSelectedGenre(genre)}
            >
                {genre}

            </button>

            ))}

        </div>

    </div>

    {/*  Catálogo de filmes */}
    <div className="movie-grid">
       {filteredMovies.length > 0 ? (

        currentMovies.map((movie) => (
        
         <MovieCard 
         key={movie.id}
         movie={movie}
         onClick={() => setSelectedMovie(movie)} 

         />

        ))

    ) : ( 
        <p className="empty-results">
            Nenhum filme encontrado.
        </p>

    )}    
    </div> {/* Fechamento do div Grid */}
    {/* Páginação */}
    {totalPages > 1 && (
        <div className="pagination">

            <button className="pagination-button" disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage -1)}>
                Anterior
            </button>

            <div className="pagination-numbers">

                {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
                    <button key={page} className={currentPage === page ? "pagination-number active" : "pagination-number"}
                

                onClick={() => setCurrentPage(page)}

                >

                {page} 

                </button>

                ))}

            </div>

                <button 
                    className="pagination-button" 
                    disabled={currentPage === totalPages} 
                    onClick={() => setCurrentPage(currentPage + 1)}>

                    Próximo

                </button>
        </div>

    )}

    {/* Modal de detalhes */}
        {selectedMovie && (
            <div className="modal-overlay" onClick={() => setSelectedMovie(null)} >
              <div className="movie-modal" onClick={(event) => event.stopPropagation()}>

                <button className="modal-close" onClick={() => setSelectedMovie(null)}>
                     ×
                </button>

                {selectedMovie.poster && (
                    <img
                        src={selectedMovie.poster}
                        alt={`Pôster de ${selectedMovie.title}`}
                    />
                    )}

                <div className="modal-information">
                    <h2>{selectedMovie.title}</h2>

                    <div className="modal-details">
                        <span>{selectedMovie.year}</span>
                        <span>★ {selectedMovie.rating}</span>
                    </div>

                    <div className="modal-metadata">

                        <span>{selectedMovie.genre}</span>

                        <span>
                            {Math.floor(selectedMovie.duration / 60)}h{""}
                            {selectedMovie.duration % 60}min
                        </span>

                        <span>
                            Direção : {selectedMovie.director}
                        </span>
                    </div>

                    <div className="modal-synopsis">
                        <h3>Sinopse</h3>

                        <p>{selectedMovie.synopsis}</p>
                    </div>
                </div>
              </div>
            </div>
        )}    

      </section>
    );
}

export default MovieSection;