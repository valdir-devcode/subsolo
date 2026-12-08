import { Router, Get, Post, type AppRequest, type AppResponse } from "routefly";
import { LoginView } from "../views/LoginView.js";
import { backendFetch } from "../services/backend.js";

function redirect(path: string): Response {
  return new Response(null, {
    status: 302,
    headers: { Location: path },
  });
}

@Router("/")
export class AuthController {
  @Get("/login")
  login(req: AppRequest, res: AppResponse) {
    return res.react(LoginView, { error: req.query?.error });
  }

  @Get("/register")
  register(req: AppRequest, res: AppResponse) {
    return res.react(LoginView, { isRegister: true, error: req.query?.error });
  }

  @Post("/login")
  async handleLogin(req: AppRequest, res: AppResponse) {
    const { username, password } = req.body || {};
    const { ok, status, data } = await backendFetch("/auth/login", {
      method: "POST",
      body: JSON.stringify({ username, password }),
    });

    if (!ok) {
      // Se credenciais inválidas, mostra mensagem específica
      if (status === 401) {
        return redirect("/login?error=invalid_credentials");
      }
      return redirect("/login?error=server_error");
    }

    const sessionId = data.sessionId;
    if (sessionId) {
      res.cookie("session", sessionId, {
        httpOnly: true,
        sameSite: "Strict",
        path: "/",
        secure: process.env.NODE_ENV === "production",
        maxAge: 12 * 60 * 60,
      });
    }

    return redirect("/chat");
  }

  @Post("/register")
  async handleRegister(req: AppRequest, res: AppResponse) {
    const { username, password, nomeGlobal } = req.body || {};
    const { ok, status, data } = await backendFetch("/auth/register", {
      method: "POST",
      body: JSON.stringify({ username, password, nomeGlobal }),
    });

    if (!ok) {
      // Se username já existe, mostra mensagem específica
      if (status === 409) {
        return redirect("/register?error=username_taken");
      }
      // Se erro de validação (400), mostra a mensagem do backend
      if (status === 400) {
        return redirect("/register?error=" + encodeURIComponent(data.message || "validation_error"));
      }
      return redirect("/register?error=server_error");
    }

    const sessionId = data.sessionId;
    if (sessionId) {
      res.cookie("session", sessionId, {
        httpOnly: true,
        sameSite: "Strict",
        path: "/",
        secure: process.env.NODE_ENV === "production",
        maxAge: 12 * 60 * 60,
      });
    }

    return redirect("/chat");
  }

  @Post("/logout")
  logout(req: AppRequest, res: AppResponse) {
    res.clearCookie("session");
    return redirect("/login");
  }
}
