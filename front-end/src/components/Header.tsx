    

function Header(){
    return (
        
        <header className="header">

            <a href="/" className="logo">
             Movie<span>STAR</span>
            </a>

            <nav className="navigation">
                <a href="/">Início</a>
                <a href="#catalogo">Filmes</a>
                <a href="#catalogo">Categorias</a>
            </nav>

            <button className="login-button">
                Entrar 
            </button>

        </header>
        
    );
}

export default Header;