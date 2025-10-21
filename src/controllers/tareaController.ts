import { Request, Response } from "express";
import TareaService from "../services/tareaCrudService";

export class TareaController {
    public async obtenerTareaPorId(req:Request, res:Response){
        const id = req.params.id;

        if (!id){
            return res.status(400).json({ message: "Debe ingresar un ID para buscar la tarea." });
        }

        if (isNaN(Number(id))){
           return res.status(400).json({ message: "Debe ingresar un ID de tipo numerico."} );
        }

        try {
            const tarea = await TareaService.obtenerTareaPorId(Number(id));

            if (!tarea){
                return res.status(404).json({ message: "No existe una tarea con el ID ingresado."});
            }
    
            res.status(200).json(tarea);
        } catch (err){
            if (err instanceof Error){
                return res.status(500).json({ message: "Ha ocurrido un problema al intentar buscar la tarea.", error: err.message });
            }
        }
    }

    public async obtenerTareaPorTitulo(req:Request, res:Response){
        const titulo = req.params.titulo;

        if (!titulo){
            return res.status(400).json({ message: "Debe ingresar un titulo para buscar la tarea." });
        }

        try {
            const tarea = await TareaService.obtenerTareaPorTitulo(titulo);

            if (!tarea){
                return res.status(404).json({ message: "No existe una tarea con el titulo ingresado."});
            }
    
            return res.status(200).json(tarea);
        } catch (err){
            if (err instanceof Error){
                return res.status(500).json({ message: "Ha ocurrido un problema al intentar buscar la tarea.", error: err.message });
            }
        }
    }

    public async obtenerTareas(req:Request, res:Response){
        try {
            const tareas = await TareaService.obtenerTareas();
            return res.status(200).json(tareas);
        } catch (err){
            if (err instanceof Error){
                return res.status(500).json({ message: "Ha ocurrido un problema al intentar obtener todas las tareas.", error: err.message });
            }
        }
    }

    public eliminarTarea(req:Request, res:Response){
        const id = req.params.id;

        if (!id){
            return res.status(400).json({ message: "Debe ingresar un ID para eliminar la tarea." });
        }

        if (isNaN(Number(id))){
           return res.status(400).json({ message: "Debe ingresar un ID de tipo numerico."} );
        }

        try {
            TareaService.eliminarTarea(Number(id));
            res.status(200).json({ message: "Tarea eliminada correctamente" });
        } catch (err){
            if (err instanceof Error){
                return res.status(500).json({ message: "Ha ocurrido un problema al intentar eliminar la tarea.", error: err.message });
            }
        }
    }

    public agregarTarea(req:Request, res:Response){
        const { titulo, descripcion, completada } = req.body;

        if (!titulo || !descripcion) {
            return res.status(400).json({ message: "Debe ingresar un titulo y una descripcion para crear la tarea." });
        }

        try {
            TareaService.agregarTarea(titulo, descripcion, completada);
            return res.status(201).json({ message: "Tarea creada correctamente."});
        } catch (err){
            if (err instanceof Error){
                return res.status(500).json({ message: "Ha ocurrido un problema al intentar crear la tarea.", error: err.message });
            }
        }
    }

    public modificarTarea(req:Request, res:Response){
        const id = req.params.id;
        const { titulo, descripcion, completada } = req.body;
        console.log(typeof completada, completada);

        if (!id){
            return res.status(400).json({ message: "Debe ingresar un ID para modificar la tarea." });
        }

        if (isNaN(Number(id))){
           return res.status(400).json({ message: "Debe ingresar un ID de tipo numerico."} );
        }

        if (!titulo && !descripcion && completada === undefined) {
            return res.status(400).json({ message: "Debe ingresar al menos un cambio para para modificar la tarea." });
        }

        try {
            TareaService.modificarTarea(Number(id), titulo, descripcion, completada);
            return res.status(200).json({ message: "Tarea modificada correctamente."});
        } catch (err){
            if (err instanceof Error){
                return res.status(500).json({ message: "Ha ocurrido un problema al intentar modificar la tarea.", error: err.message });
            }
        }
    }
}

export default new TareaController();