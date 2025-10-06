// las funciones que se encargaran de manejar la consulta y la respuesta
import WorkspacesRepository from "../repositories/workspace.repository.js";
import { validarId } from "../utils/validations.utils.js";
import { ServerError } from "../utils/customError.utils.js";

class WorkspaceController {
  static async getAll(request, response) {
    try {
      const workspaces = await WorkspacesRepository.getAll();
      response.json({
        status: "OK",
        message: "Lista de espacios de trabajo obtenida correctamente",
        data: {
          workspaces: workspaces,
        },
      });
    } catch (error) {
      console.log(error);
      // Evaluamos si es un error que nosotros definimos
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

  static async getById(request, response) {
    try {
      const workspace_id = request.params.workspace_id;

      if (validarId(workspace_id)) {
        const workspace = await WorkspacesRepository.getById(workspace_id);

        if (!workspace) {
          throw new ServerError(
            400,
            `Workspace con id ${workspace_id} no encontrado`
          );
        } else {
          return response.json({
            ok: true,
            message: `Workspace con id ${workspace._id} obtenido`,
            data: {
              workspace: workspace,
            },
          });
        }
      } else {
        throw new ServerError(400, "workspace_id debe ser un id valido");
      }
    } catch {
      console.log(error);
      // Evaluamos si es un error que nosotros definimos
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

  static async post(request, response) {
    try {
      // Es donde estará la carga util enviada por el cliente
      // Si anteriormente en el server aplicamos express.json() body siempre será de tipo objeto
      const name = request.body.name;

      // Validar que name este y que sea valido (por ejemplo un string no Vacio de no mas de 30 caracteres)
      //Valido nombre
      if (
        !name ||
        typeof name !== "string" ||
        name.length > 30 ||
        name.length === 0
      ) {
        throw new ServerError(
          400,
          "El campo name debe ser un string de menos de 30 caracteres"
        );
      } else {
        await WorkspacesRepository.createWorkspace(name, "kjasd");
        return response.status(201).json({
          ok: true,
          status: 201,
          message: "Workspace creado con exito",
        });
      }
    } catch (error) {
      console.log(error);
      // Evaluamos si es un error que nosotros definimos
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

export default WorkspaceController;
