import { Tarea } from "../models/tarea";
import { TareaCrudInterface } from "../models/interfaces/tareaCrudInterface";
import TareaCrud from "../models/implementations/tareaCrudMock";

class TareaService implements TareaCrudInterface {

    agregarTarea(titulo:string, descripcion:string, completada?:boolean): void {
        TareaCrud.agregarTarea(titulo, descripcion, completada);
    }

    obtenerTareaPorId(id: string): Promise<Tarea | undefined> {
        return TareaCrud.obtenerTareaPorId(id);
    };

    obtenerTareaPorTitulo(titulo: string): Promise<Tarea | undefined> {
        return TareaCrud.obtenerTareaPorTitulo(titulo);
    };

    obtenerTareas(): Promise<Tarea[]> {
        return TareaCrud.obtenerTareas();
    }

    eliminarTarea(id: string): void {
        TareaCrud.eliminarTarea(id);
    }

    modificarTarea(id: string, titulo?: string, descripcion?: string, completada?: boolean): void {
        TareaCrud.modificarTarea(id, titulo, descripcion, completada);
    }

}

export default new TareaService();