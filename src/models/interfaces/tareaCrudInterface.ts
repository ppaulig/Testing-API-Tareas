import { Tarea } from "../tarea";

export interface TareaCrudInterface {
    agregarTarea(titulo:string, descripcion:string, completada?:boolean):void
    obtenerTareas():Promise<Tarea[]>
    obtenerTareaPorId(id:number):Promise<Tarea | undefined>
    obtenerTareaPorTitulo(titulo:string):Promise<Tarea | undefined>
    eliminarTarea(id:number):void
    modificarTarea(id:number, titulo?:string, descripcion?:string, completada?:boolean):void
}