import { Tarea } from "../tarea";

export interface TareaCrudInterface {
    obtenerTareas():Tarea[]
    obtenerTarea(id:number):Tarea
    obtenerTarea(titulo:string):Tarea
    eliminarTarea(id:number):void
    modificarTarea(id:number, titulo?:string, descripcion?:string, completada?:boolean):void
}