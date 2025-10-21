import { Tarea } from "../models/tarea";
import { TareaCrudInterface } from "../models/interfaces/tareaCrudInterface";
import TareaCrud from "../models/implementations/tareaCrudMock";

class TareaService implements TareaCrudInterface {

    agregarTarea(titulo:string, descripcion:string, completada?:boolean): void {
        TareaCrud.agregarTarea(titulo, descripcion, completada);
    }

    obtenerTareaPorId(id: number): Promise<Tarea | undefined> {
        return TareaCrud.obtenerTareaPorId(id);
    };

    obtenerTareaPorTitulo(titulo: string): Promise<Tarea | undefined> {
        return TareaCrud.obtenerTareaPorTitulo(titulo);
    };

    obtenerTareas(): Promise<Tarea[]> {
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