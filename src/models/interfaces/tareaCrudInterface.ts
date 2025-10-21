import { Tarea } from "../tarea";

export interface TareaCrudInterface {
    agregarTarea(titulo:string, descripcion:string, completada?:boolean, id?:string):void
    obtenerTareas():Promise<Tarea[]>
    obtenerTareaPorId(id:string):Promise<Tarea | undefined>
    obtenerTareaPorTitulo(titulo:string):Promise<Tarea | undefined>
    eliminarTarea(id:string):void
    modificarTarea(id:string, titulo?:string, descripcion?:string, completada?:boolean):void
}