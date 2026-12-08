import type { Child } from "hono/jsx";

export interface LayoutProps {
  title: string;
  children: Child;
}

export function Layout(props: LayoutProps) {
  return (
    <html lang="pt-BR">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>{props.title} | DarkChat</title>
        <style>{`
          :root { --bg: #0a0a0a; --fg: #00ff41; --dim: #008f11; --err: #ff3333; }
          * { box-sizing: border-box; margin: 0; padding: 0; }
          body { background: var(--bg); color: var(--fg); font-family: ''Courier New'', monospace; padding: 2rem; line-height: 1.5; }
          .container { max-width: 800px; margin: 0 auto; }
          .box { border: 1px solid var(--dim); padding: 1.5rem; margin-bottom: 1.5rem; }
          h1, h2 { text-transform: uppercase; letter-spacing: 2px; margin-bottom: 1rem; border-bottom: 1px solid var(--dim); padding-bottom: 0.5rem; }
          input, textarea, button { background: #111; color: var(--fg); border: 1px solid var(--dim); padding: 0.75rem; width: 100%; margin-bottom: 1rem; font-family: inherit; }
          input:focus, textarea:focus { outline: none; border-color: var(--fg); }
          button { cursor: pointer; text-transform: uppercase; font-weight: bold; transition: all 0.2s; }
          button:hover { background: var(--dim); color: #000; }
          .msg { margin-bottom: 1rem; padding-bottom: 1rem; border-bottom: 1px dashed #333; }
          .msg-author { color: #fff; font-weight: bold; }
          .msg-time { color: var(--dim); font-size: 0.8rem; margin-left: 0.5rem; }
          .msg-content { margin-top: 0.5rem; white-space: pre-wrap; word-break: break-word; }
          .error { color: var(--err); margin-bottom: 1rem; }
          .nav { margin-bottom: 2rem; text-align: right; }
          .nav a { color: var(--dim); text-decoration: none; margin-left: 1rem; }
          .nav a:hover { color: var(--fg); text-decoration: underline; }
        `}</style>
      </head>
      <body>
        <div class="container">
          {props.children}
        </div>
      </body>
    </html>
  );
}
