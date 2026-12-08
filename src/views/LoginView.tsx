import { Layout } from "./Layout.js";

export interface LoginViewProps {
  error?: string;
  isRegister?: boolean;
}

function getErrorMessage(error?: string): string | null {
  if (!error) return null;
  
  const messages: Record<string, string> = {
    access_denied: "Olá! Parece que você ainda não tem uma conta. Por favor, faça seu cadastro para acessar o chat.",
    invalid_credentials: "Usuário ou senha incorretos. Tente novamente ou crie uma nova conta.",
    username_taken: "Este nome de usuário já está em uso. Escolha outro nome.",
    validation_error: "Por favor, verifique os dados preenchidos e tente novamente.",
    server_error: "Ocorreu um erro no servidor. Tente novamente em alguns instantes.",
  };
  
  return messages[error] || error;
}

export function LoginView(props: LoginViewProps) {
  const action = props.isRegister ? "/register" : "/login";
  const submitText = props.isRegister ? "Criar Conta" : "Acessar Chat";
  const errorMessage = getErrorMessage(props.error);

  return (
    <Layout title="Acesso Restrito">
      <div class="box">
        <h1>{props.isRegister ? "Registro" : "Autenticação"}</h1>
        {errorMessage && (
          <div class="error" style="padding: 1rem; margin-bottom: 1.5rem; border: 1px solid var(--err); border-radius: 4px; background: rgba(255, 51, 51, 0.1);">
            [!] {errorMessage}
          </div>
        )}
        
        <form method="post" action={action}>
          <label>Username:</label>
          <input type="text" name="username" required minlength={3} maxlength={15} pattern="[a-z0-9._-]+" title="Apenas letras minúsculas, números, ponto, underline ou hífen" />
          
          <label>Senha:</label>
          <input type="password" name="password" required minlength={8} title="Mínimo 8 caracteres, 1 maiúscula, 1 número, 1 símbolo" />
          
          {props.isRegister && (
            <>
              <label>Nome Global:</label>
              <input type="text" name="nomeGlobal" required minlength={1} maxlength={30} />
            </>
          )}
          
          <button type="submit">{submitText}</button>
        </form>
        
        <div style="margin-top: 1rem; text-align: center; font-size: 0.9rem;">
          {props.isRegister ? (
            <span>Já tem conta? <a href="/login" style="color: #fff;">Fazer login</a></span>
          ) : (
            <span>Não tem conta? <a href="/register" style="color: #fff;">Registrar</a></span>
          )}
        </div>
      </div>
    </Layout>
  );
}
