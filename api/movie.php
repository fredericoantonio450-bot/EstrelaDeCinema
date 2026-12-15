<?php 

// Define que a resposta será Json
header("Content-Type: application/json; charset=UTF-8");

// Permite requisições do frontend Vite durante o desenvolvimento 
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Origin: Content-Type");

// Responde ás requisições de verificações CORS
if($_SERVER["REQUEST_METHOD"] === "OPTIONS"){
    http_response_code(204);
    exit;
}

// Aceita somente GET
if($_SERVER("REQUEST_METHOD") === "GET"){
    http_response_code(405);

    echo json_encode([
        "sucess" => false,
        "message" => "Método não permitido"
    ]);

    exit;
}

try{
    // IMPORTAÇÕES  
    require_once __DIR__ . "/../globals.php";
    require_once __DIR__ . "/../db.php";
    require_once __DIR__ . "/../dao/MovieDAO.php";

    // Instancia o DAO utilizando a conexão PDO
    $movieDao = new MovieDAO($conn);

    // Busca todos os filmes cadastrados
    $movies = $movieDao->findAll();

    // Converte os objetos para o formato esperado pelo React   
    $response = [];

    foreach($movies as $movie){
        $response[] = [
            "id" => (int) $movie->id,
            "title" => $movie->title,
            "year" => 0,
            "rating" => 0,
            "color" => "#18181b",
            "poster" => !empty($movie->image) ? rtrim($BASE_URL, "/") . "/img/movies/" . rawurlencode($movie->image) : null,
            "synopsis" => $movie->description,
            "genre" => $movie->category,
            "duration" => (int) filter_var($movie->length, FILTER_SANITIZE_NUMBER_INT),
            "director" => "Não informado"
        ];
    }

    // Retorno os dados em Json
    echo json_encode([
        "sucess" => true,
        "total" => count($response),
        "data" => $response
    ], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);

} catch (Throwable $e){
    error_log("Erro na API de filmes: " . $e->getMessage());

    http_response_code(500);
    
    echo json_encode([
        "sucess" => false,
        "message" => "Não foi possível carregar os filmes. "
    ], JSON_UNESCAPED_UNICODE);
}