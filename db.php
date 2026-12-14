<?php

  $db_name = "moviestar";
  $db_host = "localhost";
  $db_user = "root";
  $db_pass = "";

  try{

    $conn = new PDO("mysql:host=$db_host; dbname=$db_name; charset=utf8mb4",$db_user, $db_pass);

    // Habilidade o lançamento de exceções para erros de SQL
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    // Define o retorno de resultado como arrays associativos 
    $conn->setAttribute(
      PDO::ATTR_DEFAULT_FETCH_MODE,
      PDO::FETCH_ASSOC
    );


  }catch(PDOException $e){

    error_log("Erro de conexão com o banco: " . $e->getMessage());

    http_response_code(500);

    exit("Erro interno ao conectar ao banco de dados.");

  }