// Maneja todas las consultas referidas a workspace

// src/routes/workspace.js
import express from "express";
import WorkspacesRepository from "../repositories/workspace.repository.js";
import { validarId } from "../utils/validations.utils.js";
import { ServerError } from "../utils/customError.utils.js";
import WorkspaceController from "../controllers/workspace.controller.js";

// Acá estamos creando un enrutador de express
const workspace_router = express.Router();

workspace_router.get("/", WorkspaceController.getAll);

workspace_router.get("/:workspace_id", WorkspaceController.getById);

// Este es el endpoint para crear workspaces
workspace_router.post("/", WorkspaceController.post);

export default workspace_router;
