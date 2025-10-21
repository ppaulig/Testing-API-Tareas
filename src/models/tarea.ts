export class Tarea {
// Atributos de instancia
    protected id = "";
    protected titulo:string;
    protected descripcion:string;
    protected completada = false;

    constructor(titulo:string, descripcion:string, completada?:boolean){
        this.titulo = titulo;
        this.descripcion = descripcion
        if (completada !== undefined){
            this.completada = completada;
        }
    }

// Metodos de instancia
    obtenerId():string {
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

    establecerId(id:string){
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