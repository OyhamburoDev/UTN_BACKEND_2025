app.get("/", (request, response) => {
  response.send("Hello world!");
});

app.get("/test", (request, response) => {
  response.send("this is test port");
});
