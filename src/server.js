import ENVIRONMENT from "./config/environment.config.js";
import connectMongoDB from "./config/mongoDB.config.js";
import workspace_router from "./routes/workspace.route.js";
import jwt from "jsonwebtoken";

/* 
sing: se usa para firmar tokens
-payload: Carga util, la información que llevara el token, es el objeto que será guardado dentro del token.
NO GUARDAR INFORMACIÓN SENSIBLE.

-secretorprivatekey(clave secreta para firmar). Si te roban esta clave tus tokens son inseguros.

-configuraciones, por ejemplo, una fecha de expiración
*/

// {
//   name: "pepe";
// }

const token_test = jwt.sign(
  {
    nombre: "pepe",
  },
  ENVIRONMENT.jWT_SECRET_KEY,
  {
    expiresIn: "24h",
  }
);

console.log(token_test);

connectMongoDB();

import express from "express";
import auth_router from "./routes/auth.route.js";
import cors from "cors";
import authMiddlewate from "./middlewares/auth.middleware.js";
import MemberWorkspaceRepository from "./repositories/memberWorkspace.repository.js";

const app = express();

app.use(cors());

app.use(express.json());

app.get("/api/status", (request, response) => {
  response.send({
    ok: true,
    message: "Esto esta funcionando",
  });
});

app.get("/api/ping", (request, response) => {
  response.send({
    ok: true,
    message: "pong",
  });
});

app.get("/api/healh-check", (request, response) => {
  response.send({
    ok: true,
    message: "pong",
  });
});

app.use("/api/workspace", workspace_router);
app.use("/api/auth", auth_router);

/* 
Personalizar el randomMiddleware para que podamos configurar el numero minimo de suerte (0.5 por defecto)
*/

// const randomMiddleware = (request, response, next) => {
//   const numero_random = Math.random();
//   if (numero_random < 0.5) {
//     response.send({ message: "Tienes mala suerte" });
//   } else {
//     next();
//   }
// };

// const randomMiddleware = (minimo_suerte = 0.5) => {
//   return (request, response, next) => {
//     const numero_random = Math.random();
//     if (numero_random < minimo_suerte) {
//       response.send({ message: "Tienes mala suerte" });
//     } else {
//       next();
//     }
//   };
// };

// app.get("/test", randomMiddleware(0.8), (request, response) => {
//   response.send({
//     ok: true,
//   });
// });

app.get("/ruta-protegida", authMiddlewate, (request, response) => {
  console.log(request.user);
  response.send({
    ok: true,
  });
});

app.listen(8080, () => {
  console.log("Esto esta funcionado");
  console.log(typeof "hola");
});

// MemberWorkspaceRepository.create(
//   "68d835403bcd3b0b2c962e16",
//   "68bcb03c4b3a3ddd46712b13"
// );
// MemberWorkspaceRepository.getAllWorkspaceByUserId("68d835403bcd3b0b2c962e16");
