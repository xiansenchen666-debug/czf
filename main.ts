const files = new Map([
  ["/", { path: "./index.html", type: "text/html; charset=utf-8" }],
  ["/index.html", { path: "./index.html", type: "text/html; charset=utf-8" }],
  ["/app.jsx", { path: "./app.jsx", type: "text/javascript; charset=utf-8" }],
  ["/styles.css", { path: "./styles.css", type: "text/css; charset=utf-8" }],
]);

Deno.serve(async (req: Request) => {
  const { pathname } = new URL(req.url);

  if (pathname === "/favicon.ico") {
    return new Response(null, { status: 204 });
  }

  const file = files.get(pathname);
  if (!file) {
    return new Response("Not Found", { status: 404 });
  }

  try {
    const content = await Deno.readTextFile(new URL(file.path, import.meta.url));
    return new Response(content, {
      headers: {
        "content-type": file.type,
        "cache-control": "no-cache",
      },
    });
  } catch (error) {
    console.error("Failed to read static file", pathname, error);
    return new Response("Internal Server Error", { status: 500 });
  }
});
