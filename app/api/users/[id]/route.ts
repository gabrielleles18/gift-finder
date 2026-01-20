// API Route dinâmica para usuário específico
// Exemplo: GET /api/users/123, PUT /api/users/123, DELETE /api/users/123

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  return Response.json({ message: `User ${params.id} endpoint` });
}

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  return Response.json({ message: `Update user ${params.id}` });
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  return Response.json({ message: `Delete user ${params.id}` });
}
