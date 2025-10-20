import { Tarea } from "../tarea"
import { TareaCrudInterface } from "../interfaces/tareaCrudInterface"

export class TareaCrudMock implements TareaCrudInterface{
    protected tareas:Tarea[]
    protected ultimoId:number

    constructor(){
        this.tareas = [] 
        this.ultimoId = 0
    }

    obtenerTareaPorId(id: number): Tarea | undefined {
        return this.tareas.find( (tarea:Tarea) => tarea.obtenerId() === id);
    }

    obtenerTareaPorTitulo(titulo: string): Tarea | undefined {
        return this.tareas.find( (tarea:Tarea) => (tarea.obtenerTitulo()).toLowerCase() === titulo.toLowerCase());
    }

    agregarTarea(titulo:string, descripcion:string, completada?:boolean): void {
        const nuevaTarea = new Tarea(titulo, descripcion, completada);
        this.ultimoId++;
        nuevaTarea.establecerId(this.ultimoId);
        this.tareas.push(nuevaTarea);
    }

    obtenerTareas(): Tarea[] {
        return this.tareas;
    }

    eliminarTarea(id: number): void {
        const indiceTarea = this.tareas.findIndex((tarea:Tarea) => tarea.obtenerId() == id);
        if (indiceTarea == -1) {
            throw new Error("No existe una tarea con el ID ingresado.")
        }
        this.tareas.splice(indiceTarea, 1);
    }

    modificarTarea(id: number, titulo?: string, descripcion?: string, completada?: boolean): void {
        const tarea = this.obtenerTareaPorId(id)
        if (!tarea) {
            throw new Error("No existe una tarea con el ID ingresado.");
        }
        if (titulo) {
            tarea.modificarTitulo(titulo);
        }
        if (descripcion) {
            tarea.modificarDescripcion(descripcion);
        }
        if (completada !== undefined) {
            tarea.modificarEstado(completada);
        }
    }
}

export default new TareaCrudMock();