export class Tarea {
// Atributo de clase
    protected static contadorId = 0;
// Atributos de instancia
    protected id:number;
    protected titulo:string;
    protected descripcion:string;
    protected completada:boolean;

    constructor(titulo:string, descripcion:string, completada?:boolean){
        this.id = ++Tarea.contadorId;
        this.titulo = titulo;
        this.descripcion = descripcion
        if (completada){
            this.completada = completada;
        }
        this.completada = false; // Si el usuario no indica el estado de la tarea, se predefine como false (incompleta).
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