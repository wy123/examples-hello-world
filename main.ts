// 直接写 JS/TS，不需要 GitHub
Deno.serve((req) => {
  return new Response("Hello from my own code! 🚀", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
});
