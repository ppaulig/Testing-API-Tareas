import { Tarea } from "../tarea";

export interface TareaCrudInterface {
    agregarTarea(titulo:string, descripcion:string, completada?:boolean):void
    obtenerTareas():Tarea[]
    obtenerTareaPorId(id:number):Tarea | undefined
    obtenerTareaPorTitulo(titulo:string):Tarea | undefined
    eliminarTarea(id:number):void
    modificarTarea(id:number, titulo?:string, descripcion?:string, completada?:boolean):void
}