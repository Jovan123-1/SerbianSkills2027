<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=UTF-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method Not Allowed'], JSON_UNESCAPED_UNICODE);
    exit;
}

$rawBody = file_get_contents('php://input');
if ($rawBody === false || trim($rawBody) === '') {
    http_response_code(400);
    echo json_encode(['error' => 'Neispravan JSON zahtev.'], JSON_UNESCAPED_UNICODE);
    exit;
}

$data = json_decode($rawBody, true);
if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['error' => 'Neispravan JSON format.'], JSON_UNESCAPED_UNICODE);
    exit;
}

$title = isset($data['title']) && is_string($data['title']) ? trim($data['title']) : '';
$description = isset($data['description']) && is_string($data['description']) ? trim($data['description']) : '';
$category = isset($data['category']) && is_string($data['category']) ? trim($data['category']) : '';
$priority = isset($data['priority']) && is_string($data['priority']) ? trim($data['priority']) : '';

$allowedCategories = ['Frontend', 'Backend', 'UI/UX'];
$allowedPriorities = ['Nizak', 'Srednji', 'Visok'];

$titleLen = mb_strlen($title, 'UTF-8');
$descLen = mb_strlen($description, 'UTF-8');

if (
    $titleLen < 4 || $titleLen > 150 ||
    $descLen < 10 || $descLen > 500 ||
    !in_array($category, $allowedCategories, true) ||
    !in_array($priority, $allowedPriorities, true)
) {
    http_response_code(400);
    echo json_encode(['error' => 'Neispravni podaci.'], JSON_UNESCAPED_UNICODE);
    exit;
}

require_once __DIR__ . '/db.php';

try {
    $pdo = getDb();
    $status = 'U toku';

    $stmt = $pdo->prepare(
        'INSERT INTO tasks (title, description, category, priority, status)
         VALUES (:title, :description, :category, :priority, :status)'
    );

    $stmt->execute([
        ':title' => $title,
        ':description' => $description,
        ':category' => $category,
        ':priority' => $priority,
        ':status' => $status,
    ]);

    $id = (int) $pdo->lastInsertId();

    http_response_code(201);
    echo json_encode([
        'id' => $id,
        'title' => $title,
        'description' => $description,
        'category' => $category,
        'priority' => $priority,
        'status' => $status,
    ], JSON_UNESCAPED_UNICODE);
} catch (Throwable) {
    http_response_code(500);
    echo json_encode(['error' => 'Greška na serveru pri upisu zadatka.'], JSON_UNESCAPED_UNICODE);
}