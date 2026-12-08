import { Layout } from "./Layout.js";

export interface Message {
  id: string;
  content: string;
  authorUsername: string;
  createdAt: string;
}

export interface ChatViewProps {
  messages: Message[];
  error?: string;
  isAuthenticated?: boolean;
}

export function ChatView(props: ChatViewProps) {
  return (
    <Layout title="Chat Global">
      <div class="nav">
        {props.isAuthenticated ? (
          <form method="post" action="/logout" style="display: inline;">
            <button type="submit" style="width: auto; padding: 0.5rem 1rem; margin: 0;">Sair</button>
          </form>
        ) : (
          <span>
            <a href="/login" style="color: var(--dim); text-decoration: none; margin-right: 1rem;">Login</a>
            <a href="/register" style="color: var(--dim); text-decoration: none;">Registrar</a>
          </span>
        )}
      </div>

      <div class="box">
        <h2>Mensagens Recentes</h2>
        {props.error && <div class="error">[!] {props.error}</div>}
        
        {props.messages.length === 0 ? (
          <p style="color: #666; font-style: italic;">Nenhuma mensagem ainda. Seja o primeiro.</p>
        ) : (
          props.messages.map((msg) => (
            <div class="msg">
              <span class="msg-author">{msg.authorUsername}</span>
              <span class="msg-time">{new Date(msg.createdAt).toLocaleString('pt-BR')}</span>
              <div class="msg-content">{msg.content}</div>
            </div>
          ))
        )}
      </div>

      <div class="box">
        <h2>Enviar Mensagem</h2>
        {props.isAuthenticated ? (
          <form method="post" action="/chat/messages">
            <textarea name="content" rows={3} required maxlength={500} placeholder="Digite sua mensagem (máx. 500 caracteres)..."></textarea>
            <button type="submit">Enviar</button>
          </form>
        ) : (
          <div style="text-align: center; padding: 1rem;">
            <p style="color: var(--dim); margin-bottom: 1rem;">
              Você precisa estar logado para enviar mensagens.
            </p>
            <a href="/login" style="color: #fff; text-decoration: underline; margin-right: 1rem;">Fazer Login</a>
            <span style="color: var(--dim);">ou</span>
            <a href="/register" style="color: #fff; text-decoration: underline; margin-left: 1rem;">Criar Conta</a>
          </div>
        )}
      </div>
      
      <div style="text-align: center; margin-top: 1rem;">
        <a href="/chat" style="color: var(--dim); text-decoration: none;">[ Atualizar Página ]</a>
      </div>
    </Layout>
  );
}
