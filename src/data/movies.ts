import type { Movie } from "../types/movie";

import interestelar from "../assets/movies/interestelar.jpg";
import poderosoChefao from "../assets/movies/poderoso-chefao.jpg";
import batman from "../assets/movies/batman.jpg";
import aOrigem from "../assets/movies/a-origem.jpg";
import homemAranhaNovoDia from "../assets/movies/homem-aranha-um-novo-dia.jpg";
import aranhaverso from "../assets/movies/aranhaverso.jpg";
import madMax from "../assets/movies/mad-max.jpg";
import jogadorNumero1 from "../assets/movies/jogador-numero-1.jpg";
import amanhecerNaColheita from "../assets/movies/amanhecer-na-colheita.jpg";
import jogosVorazesFinal from "../assets/movies/jogos-vorazes-final.jpg";

const movies: Movie[] = [

    {
        id: 1,
        title: "Interestelar",
        year: 2014,
        rating: 8.7,
        color: "linear-gradient(145deg, #172554, #172554, #020617)",
        poster: interestelar,
        synopsis: "Em um futuro em que a Terra enfrenta uma crise ambiental e alimentar, um grupo de exploradores parte em uma missão espacial em busca de um novo lar para a humanidade.",
        genre:"Ficção científica, Drama",
        duration:169, 
        director:"Christopher Nolan"    
    },

    {
        id:2,
        title: "O Poderoso Chefão",
        year: 1972,
        rating: 9.2,
        color: "linear-gradient(145deg, #451a03, #171717)",
        poster: poderosoChefao,
        synopsis: "Don Vito Corleone comanda uma poderosa família mafiosa. Quando seu império é ameaçado, seu filho Michael acaba envolvido nos negócios da família.",
        genre:"Crime, Drama" ,
        duration:175  , 
        director:"Francis Ford Coppola"    
    },

    {
        id: 3,
        title: "Batman",
        year: 2022,
        rating: 8.8,
        color: "linear-gradient(145deg, #713f12, #18181b)",
        poster: batman,
        synopsis: "Em Gotham City, Bruce Wayne investiga uma série de crimes que o leva a confrontar a corrupção da cidade e um misterioso criminoso."   ,
        genre: "Ação, Crime, Drama",
        duration: 176, 
        director: "Matt Reeves"    
    },

    {
        id:4,
        title: "A origem",
        year: 2010,
        rating: 8.8,
        color: "linear-gradient(145deg, #713f12, #713f12, #18181b)",
        poster: aOrigem,
        synopsis: "Dom Cobb é especialista em invadir sonhos para roubar segredos. Ele recebe uma missão diferente: implantar uma ideia na mente de uma pessoa.",
        genre: "Ficção científica, Ação, Suspense",
        duration: 148, 
        director: "Christopher Nolan"    
    },

    {
        id: 5,
        title: "Homem-Aranha: Um Novo Dia",
        year: 2026,
        rating: 7.5,
        color: "linear-gradient(145deg, #991b1b, #171717)",
        poster: homemAranhaNovoDia,
        synopsis: "Após os acontecimentos de Sem Volta Para Casa, Peter Parker segue sua vida como um herói anônimo, enfrentando novos desafios enquanto protege Nova York.",
        genre: "Ação, Aventura, Ficção científica",
        duration: 120,
        director: "Destin Daniel Cretton"
    },

     {
        id: 6,
        title: "Homem-Aranha: Através do Aranhaverso",
        year: 2023,
        rating: 8.6,
        color: "linear-gradient(145deg, #7e22ce, #172554)",
        poster: aranhaverso,
        synopsis: "Miles Morales atravessa o multiverso e encontra diferentes versões do Homem-Aranha. Uma nova aventura coloca em risco tudo aquilo em que acredita.",
        genre: "Animação, Ação, Aventura",
        duration: 140,
        director: "Joaquim Dos Santos, Kemp Powers e Justin K. Thompson"
    },
     {
        id: 7,
        title: "Mad Max: Estrada da Fúria",
        year: 2015,
        rating: 8.1,
        color: "linear-gradient(145deg, #c2410c, #171717)",
        poster: madMax,
        synopsis: "Em um mundo pós-apocalíptico, Max se une a Furiosa em uma fuga perigosa pelo deserto, enfrentando um poderoso tirano.",
        genre: "Ação, Aventura, Ficção científica",
        duration: 120,
        director: "George Miller"
    },
    {
        id: 8,
        title: "Jogador Nº 1",
        year: 2018,
        rating: 7.4,
        color: "linear-gradient(145deg, #1e40af, #581c87)",
        poster: jogadorNumero1,
        synopsis: "Em um futuro dominado pela realidade virtual, Wade Watts participa de uma competição dentro do universo OASIS para encontrar um prêmio extraordinário.",
        genre: "Ficção científica, Ação, Aventura",
        duration: 140,
        director: "Steven Spielberg"
    },
    {
        id: 9,
        title: "Jogos Vorazes: Amanhecer na Colheita",
        year: 2026,
        rating: 7.5,
        color: "linear-gradient(145deg, #a16207, #292524)",
        poster: amanhecerNaColheita,
        synopsis: "A história acompanha Haymitch Abernathy durante os acontecimentos do Segundo Massacre Quaternário, quando os distritos precisam enviar o dobro de tributos para a arena.",
        genre: "Ação, Aventura, Drama, Ficção científica",
        duration: 120,
        director: "Francis Lawrence"
    },
    {
        id: 10,
        title: "Jogos Vorazes: A Esperança – O Final",
        year: 2015,
        rating: 6.6,
        color: "linear-gradient(145deg, #991b1b, #292524)",
        poster: jogosVorazesFinal,
        synopsis: "Katniss Everdeen lidera a batalha definitiva contra a Capital, enquanto a rebelião busca encerrar o domínio do presidente Snow.",
        genre: "Ação, Aventura, Drama, Ficção científica",
        duration: 137,
        director: "Francis Lawrence"
    }
];

export default movies;
