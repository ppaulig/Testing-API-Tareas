import { Router } from "express";
import tareaController from "../controllers/tareaController";

const tareaRouter = Router();

tareaRouter.get("/", tareaController.obtenerTareas);
tareaRouter.get("/:id", tareaController.obtenerTareaPorId);
tareaRouter.get("/:titulo", tareaController.obtenerTareaPorTitulo);
tareaRouter.delete("/:id", tareaController.eliminarTarea);
tareaRouter.post("/", tareaController.agregarTarea);
tareaRouter.put("/:id", tareaController.modificarTarea);

export default tareaRouter;