// API Route dinâmica para produto específico
// Exemplo: GET /api/products/123, PUT /api/products/123, DELETE /api/products/123

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  return Response.json({ message: `Product ${params.id} endpoint` });
}

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  return Response.json({ message: `Update product ${params.id}` });
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  return Response.json({ message: `Delete product ${params.id}` });
}
