export class Tarea {
// Atributos de instancia
    protected id = 0;
    protected titulo:string;
    protected descripcion:string;
    protected completada:boolean;

    constructor(titulo:string, descripcion:string, completada?:boolean){
        this.titulo = titulo;
        this.descripcion = descripcion
        if (completada === undefined){
            this.completada = false;
        }
        else {
            this.completada = completada;
        }
         // Si el usuario no indica el estado de la tarea, se predefine como false (incompleta).
    }

// Metodos de instancia
    obtenerId():number {
        return this.id;
    }
    obtenerTitulo():string {
        return this.titulo;
    }
    obtenerDescripcion():string {
        return this.descripcion;
    }
    estaCompletada():boolean {
        return this.completada;
    }

    establecerId(id:number){
        this.id = id;
    }
    modificarTitulo(titulo:string):void {
        this.titulo = titulo;
    }
    modificarDescripcion(descripcion:string):void {
        this.descripcion = descripcion;
    }
    modificarEstado(completada:boolean):void {
        this.completada = completada;
    }
}