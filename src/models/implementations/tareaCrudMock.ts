import { Tarea } from "../tarea"
import { TareaCrudInterface } from "../interfaces/tareaCrudInterface"

export class TareaCrudMock implements TareaCrudInterface{
    protected tareas:Tarea[]
    protected ultimoId:number

    constructor(){
        this.tareas = [] 
        this.ultimoId = 0
    }

    obtenerTareaPorId(id: number): Promise<Tarea | undefined> {
        return new Promise<Tarea | undefined>((resolve) => {
            resolve(this.tareas.find( (tarea:Tarea) => tarea.obtenerId() === id));
        })  
    }

    obtenerTareaPorTitulo(titulo: string): Promise<Tarea | undefined> {
        return new Promise<Tarea | undefined> ((resolve) => {
            resolve(this.tareas.find( (tarea:Tarea) => (tarea.obtenerTitulo()).toLowerCase() === titulo.toLowerCase()));
        }) 
    }

    agregarTarea(titulo:string, descripcion:string, completada?:boolean): void {
        const nuevaTarea = new Tarea(titulo, descripcion, completada);
        this.ultimoId++;
        nuevaTarea.establecerId(this.ultimoId);
        this.tareas.push(nuevaTarea);
    }

    obtenerTareas(): Promise<Tarea[]> {
        return new Promise<Tarea[]>((resolve) => {
            resolve(this.tareas);
        })      
    }

    eliminarTarea(id: number): void {
        const indiceTarea = this.tareas.findIndex((tarea:Tarea) => tarea.obtenerId() == id);
        if (indiceTarea == -1) {
            throw new Error("No existe una tarea con el ID ingresado.")
        }
        this.tareas.splice(indiceTarea, 1);
    }

    modificarTarea(id: number, titulo?: string, descripcion?: string, completada?: boolean): void {
        const tarea = this.tareas.find( (tarea:Tarea) => tarea.obtenerId() === id);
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
