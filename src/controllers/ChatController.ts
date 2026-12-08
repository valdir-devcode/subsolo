import { Router, Get, Post, type AppRequest, type AppResponse } from "routefly";
import { ChatView } from "../views/ChatView.js";
import { backendFetch } from "../services/backend.js";

function redirect(path: string): Response {
  return new Response(null, {
    status: 302,
    headers: { Location: path },
  });
}

@Router("/chat")
export class ChatController {
  @Get("/")
  async viewChat(req: AppRequest, res: AppResponse) {
    // Leitura é PÚBLICA. Não precisa de cookie para buscar mensagens.
    const { ok, data } = await backendFetch("/messages");

    if (!ok) {
      // Se o backend falhar, mostra a página mesmo assim com array vazio
      // ou redireciona se for erro crítico (500). Aqui vamos apenas renderizar vazio.
    }

    // Verifica se o usuário tem sessão (para mostrar/esconder o formulário)
    const isAuthenticated = Boolean(req.cookies?.session);

    return res.react(ChatView, { 
      messages: data?.messages || [],
      isAuthenticated,
      error: req.query?.error 
    });
  }

  @Post("/messages")
  async sendMessage(req: AppRequest, res: AppResponse) {
    const { content } = req.body || {};
    
    const { ok, status, data } = await backendFetch("/messages", {
      method: "POST",
      headers: {
        Cookie: `session=${req.cookies.session}`,
      },
      body: JSON.stringify({ content }),
    });

    // Se não autenticado (401), redireciona para login com mensagem amigável
    if (status === 401) {
      return redirect("/login?error=access_denied");
    }

    if (!ok) {
      return redirect("/chat?error=" + encodeURIComponent(data.message || "Falha ao enviar mensagem"));
    }

    return redirect("/chat");
  }
}
