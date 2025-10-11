import ENVIRONMENT from "../config/environment.config.js";
import transporter from "../config/mailer.config.js";
import UserRepository from "../repositories/user.repository.js";
import { ServerError } from "../utils/customError.utils.js";
import jwt from "jsonwebtoken";

import bcrypt from "bcrypt";

class AuthService {
  static async register(username, password, email) {
    //Verificar que el usuario no este repetido
    // .getByEmail en UserRepository
    const user_found = await UserRepository.getByEmail(email);
    if (user_found) {
      throw new ServerError(400, "Este email ya esta en uso");
    }
    //Encriptar la contraseña
    const password_hashed = await bcrypt.hash(password, 12);

    //Guardarlo en la base de datos
    const user_created = await UserRepository.createUser(
      username,
      email,
      password_hashed
    );

    const verification_token = jwt.sign(
      {
        email: email,
        user_id: user_created._id,
      },
      ENVIRONMENT.jWT_SECRET_KEY
    );

    // Enviar un mail de verificacion

    await transporter.sendMail({
      from: "aguschichoandu@gmail.com",
      to: "aguschichoandu@gmail.com",
      subject: "Verificación de correo electrónico",
      html: `
      <h1>
      Hola desde node.js
      </h1>
      <p>
      Este es un mail de verificación
      </p>
      <a href='${ENVIRONMENT.URL_API_BACKEND}/api/auth/verify-email/${verification_token}'>Verificar email</a>
      `,
    });
  }

  static async verifyEmail(verification_token) {
    console.log("🔵 ENTRANDO A AUTH SERVICE");
    console.log("🎫 Token recibido:", verification_token);
    console.log(
      "🔑 SECRET KEY:",
      ENVIRONMENT.jWT_SECRET_KEY ? "✅ Existe" : "❌ No existe"
    );

    try {
      console.log("🔄 Verificando token...");
      const payload = jwt.verify(
        verification_token,
        ENVIRONMENT.JWT_SECRET_KEY
      );
      console.log("✅ TOKEN VÁLIDO - Payload:", { payload });

      console.log("💾 Actualizando usuario...");
      await UserRepository.updateById(payload.user_id, {
        verified_email: true, // ← corregido
      });
      console.log("✅ Usuario actualizado");

      return payload;
    } catch (error) {
      console.log("❌ ERROR EN AUTH SERVICE:", error.message);
      console.log("❌ Tipo de error:", error.constructor.name);

      if (error instanceof jwt.JsonWebTokenError) {
        throw new ServerError(400, "Token inválido");
      }
      throw error;
    }
  }

  static async login(email, password) {
    /* 
    -Buscar por email y guardar en una variable
          No se encontro: Tiramos error 404 'Email no registrado'
          -usamos  bcrypt.compare para checkear que la password recibida sea igual al hash guardado en DB
          -En caso que no sean iguales: 401 (Unauthorized) 'Contraseña inválida'
        - Generar el authorization_token con los datos que consideremos importantes para una sesion: 
        (name, email, rol, created_at) (No pasar datos sensibles)
        -Retornar el token
    */

    const user = await UserRepository.getByEmail(email);
    if (!user) {
      throw new ServerError(404, "Email no registrado");
    }

    if (user.verified_email === false) {
      throw new ServerError(401, "Email no verificado");
    }

    const is_same_password = await bcrypt.compare(password, user.password);
    if (is_same_password === false) {
      throw new ServerError(401, "Contraseña inválida");
    }

    const authorization_token = jwt.sign(
      {
        id: user._id,
        name: user.name,
        email: user.email,
        created_at: user.created_at,
      },
      ENVIRONMENT.jWT_SECRET_KEY,
      {
        expiresIn: "7d",
      }
    );

    return { authorization_token };
  }
}

export default AuthService;
