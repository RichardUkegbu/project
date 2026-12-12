<?php

// Allow requests from your frontend origin
header("Access-Control-Allow-Origin: http://localhost:1111");

// Allow specific HTTP methods (GET, POST, OPTIONS, etc.)
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");

// Allow headers that your frontend might be sending (like Content-Type)
header("Access-Control-Allow-Headers: Content-Type, Authorization");

// Handle the "preflight" OPTIONS request instantly
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

// Your actual API logic continues below...




// Database Credentials
$host     = "localhost";
$db_name  = "contact_db";
$username = "root";
$password = "";

// Read incoming JSON body
$data = json_decode(file_get_contents("php://input"), true);

$name    = filter_var(trim($data['name'] ?? ''), FILTER_SANITIZE_SPECIAL_CHARS);
$email   = filter_var(trim($data['email'] ?? ''), FILTER_VALIDATE_EMAIL);
$subject = filter_var(trim($data['subject'] ?? ''), FILTER_SANITIZE_SPECIAL_CHARS);
$message = filter_var(trim($data['message'] ?? ''), FILTER_SANITIZE_SPECIAL_CHARS);

// Validate required fields
if (empty($name) || !$email || empty($subject) || empty($message)) {
    http_response_code(400);
    echo json_encode(["success" => false, "message" => "Please fill in all required fields accurately."]);
    exit();
}

try {
    // Establish Database Connection
    $pdo = new PDO("mysql:host=$host;dbname=$db_name;charset=utf8mb4", $username, $password, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC
    ]);

    // Insert record safely using prepared statements
    $stmt = $pdo->prepare("INSERT INTO messages (name, email, subject, message) VALUES (:name, :email, :subject, :message)");
    $stmt->execute([
        ':name'    => $name,
        ':email'   => $email,
        ':subject' => $subject,
        ':message' => $message
    ]);

    http_response_code(201);
    echo json_encode(["success" => true, "message" => "Thank you! Your message has been sent."]);

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(["success" => false, "message" => "Database error: Unable to submit message."]);
}
?>