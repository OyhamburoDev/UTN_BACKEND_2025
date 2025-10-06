import AuthService from "../services/auth.service.js";
import { ServerError } from "../utils/customError.utils.js";

class AuthController {
  static async register(request, response) {
    try {
      /* Recibiremos un username, emial, password
        Validar los tres campos
        */

      const { username, email, password } = request.body;
      console.log(request.body);
      if (!username) {
        throw new ServerError(400, "Debe escribir un nombre de usuario");
      }
      const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

      if (!email || !emailRegex.test(email.toLowerCase())) {
        throw new ServerError(400, "Debe escribir un email válido");
      }

      if (!password || password.length < 8) {
        throw new ServerError(400, "Debe escribir una contraseña valida");
      }

      await AuthService.register(username, password, email);
      response.json({
        ok: true,
        status: 200,
        message: "usuario registrado correctamente",
      });
    } catch (error) {
      console.log(error);
      if (error.status) {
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
  }

  static async login(request, response) {
    try {
      const { email, password } = request.body;
      /* 
      'Validar que el email y la password sean válidas  
      */
      const { authorization_token } = await AuthService.login(email, password);
      return response.json({
        ok: true,
        message: "Logueado con exito",
        status: 200,
        data: {
          authorization_token: authorization_token,
        },
      });
    } catch (error) {
      console.log(error);
      if (error.status) {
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
  }
  static async verifyEmail(request, response) {
    try {
      const { verification_token } = request.params;
      await AuthService.verifyEmail(verification_token);

      return response.json({
        ok: true,
        status: 200,
        message: "Usuario validado",
      });
    } catch (error) {
      console.log("❌ Error:", error);
      if (error.status) {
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
  }
}

/* 
Como hacer un restablecimiento de contraseña

GET /api/auth/forgot-password/:user_email
    Validar que el email pertenezca a un usuario
    Crear un token con el user_id
    Enviar un email al usaurio con el link de restablecimiento (este link tendra el token creado )
    Ejemplo link de restablecimiento:
    http://url_frontend.com/reset-password/:reset_token

Del lado del frontend hay que hacer un formulario que te solicite la nueva contraseña
y una vez enviado debe enviar tanto la contraseña nueva como el reset_token


*/

export default AuthController;
