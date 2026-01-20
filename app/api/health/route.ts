// Endpoint de health check
// Útil para monitoramento

export async function GET() {
  return Response.json({ status: 'ok', timestamp: new Date().toISOString() });
}
