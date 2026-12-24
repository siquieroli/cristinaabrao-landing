import { lerFoto } from "@/servidor/armazenamento";

/** Fotos enviadas pelo painel. O nome é único por envio, então pode ficar em cache para sempre. */
export async function GET(_: Request, { params }: RouteContext<"/enviadas/[nome]">) {
  const { nome } = await params;
  const foto = /^[0-9a-f-]{36}\.jpg$/.test(nome) ? await lerFoto(nome) : null;
  if (!foto) return new Response("Foto não encontrada", { status: 404 });
  return new Response(foto, {
    headers: {
      "Content-Type": "image/jpeg",
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
