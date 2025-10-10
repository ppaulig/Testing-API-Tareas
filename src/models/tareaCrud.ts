import { Tarea } from "./tarea"
import { TareaCrudInterface } from "./interfaces/tareaCrudInterface"

export class TareaCrud implements TareaCrudInterface{
    obtenerTareas(): Tarea[] {
        throw new Error("Method not implemented.")
    }
    obtenerTarea(id: number): Tarea
    obtenerTarea(titulo: string): Tarea
    obtenerTarea(titulo: unknown): Tarea {
        throw new Error("Method not implemented.")
    }
    eliminarTarea(id: number): void {
        throw new Error("Method not implemented.")
    }
    modificarTarea(id: number, titulo?: string, descripcion?: string, completada?: boolean): void {
        throw new Error("Method not implemented.")
    }
}