import { Tarea } from "../models/tarea";
import { TareaCrudInterface } from "../models/interfaces/tareaCrudInterface";
import TareaCrud from "../models/implementations/tareaCrudMock";
import { T } from "vitest/dist/chunks/reporters.d.BFLkQcL6.js";

class TareaService implements TareaCrudInterface {

    agregarTarea(titulo:string, descripcion:string, completada?:boolean): void {
        TareaCrud.agregarTarea(titulo, descripcion, completada);
    }

    obtenerTareaPorId(id: number): Tarea | undefined {
        return TareaCrud.obtenerTareaPorId(id);
    };

    obtenerTareaPorTitulo(titulo: string): Tarea | undefined {
        return TareaCrud.obtenerTareaPorTitulo(titulo);
    };

    obtenerTareas(): Tarea[] {
        return TareaCrud.obtenerTareas();
    }

    eliminarTarea(id: number): void {
        TareaCrud.eliminarTarea(id);
    }

    modificarTarea(id: number, titulo?: string, descripcion?: string, completada?: boolean): void {
        TareaCrud.modificarTarea(id, titulo, descripcion, completada);
    }

}

export default new TareaService();