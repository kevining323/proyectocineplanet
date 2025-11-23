<?php
header('Content-Type: application/json');

// 🔐 Tu API Key
$apiKey = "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";

// Leer el cuerpo JSON enviado desde JS
$input = json_decode(file_get_contents("php://input"), true);
$prompt = $input["prompt"] ?? "";

if (empty($prompt)) {
    echo json_encode(["reply" => "⚠️ No se recibió mensaje."]);
    exit;
}

$curl = curl_init();
curl_setopt_array($curl, [
    CURLOPT_URL => "https://api.openai.com/v1/chat/completions",
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_POST => true,
    CURLOPT_HTTPHEADER => [
        "Content-Type: application/json",
        "Authorization: Bearer $apiKey"
    ],
    CURLOPT_POSTFIELDS => json_encode([
        "model" => "gpt-3.5-turbo",
        "messages" => [
            [
                "role" => "system",
                "content" => "Eres JPardoBot, un asistente de cine divertido y amable que recomienda películas según los gustos del usuario."
            ],
            [
                "role" => "user",
                "content" => $prompt
            ]
        ]
    ]),
]);

$response = curl_exec($curl);
$httpCode = curl_getinfo($curl, CURLINFO_HTTP_CODE);
$error = curl_error($curl);
curl_close($curl);

if ($error) {
    echo json_encode(["reply" => "❌ Error de conexión cURL: " . $error]);
    exit;
}

if ($httpCode !== 200) {
    echo json_encode(["reply" => "⚠️ Error HTTP $httpCode. La API devolvió: " . $response]);
    exit;
}

$data = json_decode($response, true);

if (isset($data["choices"][0]["message"]["content"])) {
    echo json_encode(["reply" => $data["choices"][0]["message"]["content"]]);
} else {
    echo json_encode(["reply" => "❌ Error inesperado en la respuesta: " . json_encode($data)]);
}
?>
