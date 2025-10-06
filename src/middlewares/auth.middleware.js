import ENVIRONMENT from "../config/environment.config.js";
import { ServerError } from "../utils/customError.utils.js";
import jwt from "jsonwebtoken";

const authMiddlewate = (request, response, next) => {
  try {
    // El token de autorizacion  se suele pasar por header, especificamente por el header authorization
    // Formato esperado 'Bearer token_value'
    const authorization_header = request.headers.authorization;

    if (!authorization_header) {
      throw new ServerError(400, "No hay header de autorización");
    }
    const auth_token = authorization_header.split(" ").pop();
    if (!auth_token) {
      throw new ServerError(400, "No hay token de autorización");
    }

    const user_data = jwt.verify(auth_token, ENVIRONMENT.jWT_SECRET_KEY);

    // guardamos los datos del token en la request, cosa de que otros controladores puedan acceder  a quien es el usuario
    request.user = user_data;
    next();
  } catch (error) {
    console.log(error);
    if (error instanceof jwt.JsonWebTokenError) {
      return response.status(401).json({
        ok: false,
        status: 401,
        message: "token invalido",
      });
    } else if (error instanceof jwt.TokenExpiredError) {
      return response.status(401).json({
        ok: false,
        status: 401,
        message: "token expirado",
      });
    } else if (error.status) {
      return response.status(error.status).json({
        ok: false,
        status: error.status,
        message: error.message,
      });
    } else {
      return response.status(500).json({
        ok: false,
        status: 500,
        message: "Error interno del servidor",
      });
    }
  }
};

export default authMiddlewate;
