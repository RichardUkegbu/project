<?php
header('Access-Control-Allow-Origin: *'); // Allow CORS for React frontend
header('Content-Type: application/json');

// WAMP Database Credentials
define('DB_SERVER', 'localhost');
define('DB_USERNAME', 'root');
define('DB_PASSWORD', ''); 
define('DB_NAME', 'your_database_name'); // Change to your database

// Connect to MySQL using PDO
try {
    $pdo = new PDO("mysql:host=" . DB_SERVER . ";dbname=" . DB_NAME, DB_USERNAME, DB_PASSWORD);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch(PDOException $e) {
    echo json_encode(["status" => "error", "message" => "Database connection failed"]);
    exit();
}

// Get POST data from React frontend
$data = json_decode(file_get_contents("php://input"));

if(!empty($data->username) && !empty($data->password)) {
    $username = $data->username;
    $password = $data->password;

    // Fetch user from database
    $sql = "SELECT id, username, password FROM users WHERE username = :username";
    $stmt = $pdo->prepare($sql);
    $stmt->bindParam(":username", $username, PDO::PARAM_STR);
    $stmt->execute();

    if($stmt->rowCount() == 1) {
        $row = $stmt->fetch();
        $hashed_password = $row['password'];

        // Verify password (assumes you hash passwords using password_hash in DB)
        if(password_verify($password, $hashed_password)) {
            echo json_encode(["status" => "success", "message" => "Login successful"]);
        } else {
            echo json_encode(["status" => "error", "message" => "Invalid password"]);
        }
    } else {
        echo json_encode(["status" => "error", "message" => "No account found with that username"]);
    }
} else {
    echo json_encode(["status" => "error", "message" => "Please fill all fields"]);
}
?>
