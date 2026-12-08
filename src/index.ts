import "reflect-metadata";
import { app, defineEnv, env } from "routefly";
import "./controllers/AuthController.js";
import "./controllers/ChatController.js";

const ENV = defineEnv({
  PORT: env.number({ default: 8080 }),
  BACKEND_URL: env.string({ default: "http://127.0.0.1:7000" }),
});

// Middleware global de autenticação: exige cookie 'session'
app.auth(async (req) => {
  if (req.url.includes("/login") || req.url.includes("/register")) {
    return true;
  }
  if (!req.cookies?.session) {
    return false;
  }
  return { sessionId: req.cookies.session };
});

// Headers de segurança via hook onResponse (RequestContext não tem 'res')
app.onResponse((_ctx, res) => {
  res.headers.set(
    "Content-Security-Policy",
    "default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; script-src 'none'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none';"
  );
  res.headers.set("X-Content-Type-Options", "nosniff");
  res.headers.set("X-Frame-Options", "DENY");
  res.headers.set("Referrer-Policy", "no-referrer");
});

console.log(`Iniciando DarkChat na porta ${ENV.PORT}...`);

// port é o PRIMEIRO argumento (numérico), root vai no segundo (objeto config)
await app.start(ENV.PORT, {
  root: "./src",
});
