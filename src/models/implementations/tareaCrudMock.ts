import { Tarea } from "../tarea"
import { TareaCrudInterface } from "../interfaces/tareaCrudInterface"

export class TareaCrudMock implements TareaCrudInterface{
// Atributos de instancia
    protected tareas:Tarea[]
    protected id:number

    constructor(){
        this.tareas = []
        this.id = 0
    }
    obtenerTareaPorId(id: number): Tarea | undefined {
        throw new Error("Method not implemented.")
    }
    obtenerTareaPorTitulo(titulo: string): Tarea | undefined {
        throw new Error("Method not implemented.")
    }
    agregarTarea(titulo:string, descripcion:string, completada?:boolean): void {
        throw new Error("Method not implemented.")
    }
    obtenerTareas(): Tarea[] {
        throw new Error("Method not implemented.")
    }
    eliminarTarea(id: number): void {
        throw new Error("Method not implemented.")
    }
    modificarTarea(id: number, titulo?: string, descripcion?: string, completada?: boolean): void {
        throw new Error("Method not implemented.")
    }
}

export default new TareaCrudMock();