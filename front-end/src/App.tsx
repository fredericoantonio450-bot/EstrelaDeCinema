import Header from "./components/Header";
import Hero from "./components/Hero";
import MovieSection from "./components/MovieSection";

import movies from "./data/movies";

import "./App.css";

function App() {
  return (
    <div className="app">
      <Header />

      <main>
        <Hero />

        <MovieSection
          title="Filmes em destaque"
          movies={movies}
        />
      </main>
    </div>
  );
}

export default App;