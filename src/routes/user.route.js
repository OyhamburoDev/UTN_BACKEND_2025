import mongoose from "mongoose";

/*  - app.get() nos permite configurar un endpoint en nuestro servidor
     - El primer parametro: string, que representa el endpoint que estamos configurando
     - El segundo parametro: fn, que es la accion que se ejecutara cuando suceda la consulta
      - Esta funcion puede ser asincronica en caso de ser necesario
         -Esa funcion recibe seimpre 2 parametros (Que son dados por express), request, response.
 request: es un objeto con la configuracion de la consulta
 response: Es un objeto con la configuracion de la respuesta
 response.send(): es un metodo que permite enviar un valor como respuesta de servidor. Puede ser un string o un objeto, en caso de ser un objeto será transformado a json
-(RECOMENDADO): si vas a responder un JSON deberias usar mejor response.json()
 */

app.get("/users", async (request, response) => {
  const users = await UserRepository.getAll();
  response.json({
    ok: true,
    message: "usuarios obtenidos",
    users: users,
  });
});
