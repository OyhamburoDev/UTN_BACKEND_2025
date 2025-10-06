app.get("/status", (request, response) => {
  response.json({
    ok: true,
    message: "servidor funcionando",
  });
});
