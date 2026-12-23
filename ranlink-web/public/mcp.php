<?php
// Servidor MCP de solo lectura (Streamable HTTP, sin sesión).
// Los datos salen de mcp-datos.json, que genera la compilación.

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Headers: Content-Type, Accept, MCP-Protocol-Version');
header('Access-Control-Allow-Methods: POST, OPTIONS');

$metodo = $_SERVER['REQUEST_METHOD'];
if ($metodo === 'OPTIONS') { http_response_code(204); exit; }
if ($metodo !== 'POST') { http_response_code(405); header('Allow: POST, OPTIONS'); exit; }

function responder($id, $clave, $valor) {
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['jsonrpc' => '2.0', 'id' => $id, $clave => $valor], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

$cuerpo = file_get_contents('php://input', false, null, 0, 65536);
$pedido = json_decode($cuerpo, true);
if (!is_array($pedido) || !isset($pedido['method']) || !is_string($pedido['method'])) {
    responder(null, 'error', ['code' => -32600, 'message' => 'Solicitud no válida']);
}
// Las notificaciones no llevan id y no esperan respuesta.
if (!array_key_exists('id', $pedido)) { http_response_code(202); exit; }

$id = $pedido['id'];
$params = isset($pedido['params']) && is_array($pedido['params']) ? $pedido['params'] : [];
$sinParametros = ['type' => 'object', 'properties' => new stdClass()];
$herramientas = [
    ['name' => 'consultar_planes', 'description' => 'Planes de internet para hogar de Ranlink con velocidad y precio mensual en MXN.', 'inputSchema' => $sinParametros],
    ['name' => 'consultar_contacto', 'description' => 'Domicilio y medios de contacto de Ranlink.', 'inputSchema' => $sinParametros],
];

switch ($pedido['method']) {
    case 'initialize':
        $versiones = ['2025-06-18', '2025-03-26', '2024-11-05'];
        $pedida = $params['protocolVersion'] ?? '';
        responder($id, 'result', [
            'protocolVersion' => in_array($pedida, $versiones, true) ? $pedida : $versiones[0],
            'capabilities' => ['tools' => new stdClass()],
            'serverInfo' => ['name' => 'ranlink', 'version' => '1.0.0'],
        ]);
    case 'ping':
        responder($id, 'result', new stdClass());
    case 'tools/list':
        responder($id, 'result', ['tools' => $herramientas]);
    case 'tools/call':
        $claves = ['consultar_planes' => 'planes', 'consultar_contacto' => 'contacto'];
        $nombre = $params['name'] ?? '';
        if (!is_string($nombre) || !isset($claves[$nombre])) {
            responder($id, 'error', ['code' => -32602, 'message' => 'Herramienta desconocida']);
        }
        $datos = json_decode((string) @file_get_contents(__DIR__ . '/mcp-datos.json'), true);
        if (!isset($datos[$claves[$nombre]])) {
            responder($id, 'error', ['code' => -32603, 'message' => 'Datos no disponibles']);
        }
        $texto = json_encode($datos[$claves[$nombre]], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
        responder($id, 'result', ['content' => [['type' => 'text', 'text' => $texto]]]);
    default:
        responder($id, 'error', ['code' => -32601, 'message' => 'Método no disponible']);
}
