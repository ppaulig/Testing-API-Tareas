import { test, describe, expect, beforeEach} from "vitest"
import { TareaCrudMock } from "../models/implementations/tareaCrudMock"
import { Tarea } from "../models/tarea";

describe("Prueba TDD para la clase TaskCrud", () => {

//TODO: 
// Crear los dos objetos Tarea de prueba dentro del beforEach.
// Hacer la implementacion minima VERDE.

    let tareaCrud:TareaCrudMock;
    beforeEach(() => {
        tareaCrud = new TareaCrudMock()
    })

    test("Agregar nuevas tareas", () => {
        // Arrange
        const tarea1 = new Tarea("Ir al supermercado", "Comprar ingredientes para una pastafrola.");
        const tarea2 = new Tarea("Limpiar la casa", "Arrancar limpiando desde el garage hasta el lavadero");
        // Act
        tareaCrud.agregarTarea(tarea1);
        tareaCrud.agregarTarea(tarea2);
        // Assert
        expect(tareaCrud.obtenerTareaPorId(tarea1.obtenerId())).toEqual(tarea1);
        expect(tarea1.obtenerId()).toBe(1);
        expect(tareaCrud.obtenerTareaPorId(tarea2.obtenerId())).toEqual(tarea2);
        expect(tarea2.obtenerId()).toBe(2);
    })

    test("Obtener todas las tareas", () => {
        // Arrange
        tareaCrud.agregarTarea(new Tarea("Ir al supermercado", "Comprar ingredientes para una pastafrola."))
        tareaCrud.agregarTarea(new Tarea("Limpiar la casa", "Arrancar limpiando desde el garage hasta el lavadero"))
        // Act
        const arregloTareas = tareaCrud.obtenerTareas();
        // Assert
        expect(arregloTareas.length).toBe(2);
        expect(arregloTareas[1]!.obtenerId()).toBe(2);
        expect(arregloTareas[0]!.obtenerTitulo).toEqual("Ir al supermercado");
    })

    test("Obtener tarea por el titulo", () => {
        // Arrange
        tareaCrud.agregarTarea(new Tarea("Ir al supermercado", "Comprar ingredientes para una pastafrola."))
        tareaCrud.agregarTarea(new Tarea("Limpiar la casa", "Arrancar limpiando desde el garage hasta el lavadero"))
        // Act
        const tarea = tareaCrud.obtenerTareaPorTitulo("Limpiar la casa");
        // Assert
        expect(tarea!.obtenerId()).toBe(2);
        expect(tarea!.obtenerTitulo).toEqual("Limpiar la casa");
    })

    test("Eliminar tarea por id", () => {
        // Arrange
        tareaCrud.agregarTarea(new Tarea("Ir al supermercado", "Comprar ingredientes para una pastafrola."))
        tareaCrud.agregarTarea(new Tarea("Limpiar la casa", "Arrancar limpiando desde el garage hasta el lavadero"))
        const arregloTareas1 = tareaCrud.obtenerTareas(); 
        // Act
        tareaCrud.eliminarTarea(1); // Debe eliminar la tarea del supermercado
        const arregloTareas2 = tareaCrud.obtenerTareas();
        // Assert
        expect(arregloTareas1.length).toBe(2);
        expect(arregloTareas2.length).toBe(1);
        expect(arregloTareas2[0]!.obtenerTitulo).toEqual("Limpiar la casa");
        expect(tareaCrud.obtenerTareaPorId(1)).toBeFalsy;
    })

    test("Modificar tarea por id", () => {
        // Arrange
        tareaCrud.agregarTarea(new Tarea("Ir al supermercado", "Comprar ingredientes para una pastafrola."))
        // Act
        tareaCrud.modificarTarea(1, "Nuevo titulo");
        // Assert
        expect(tareaCrud.obtenerTareaPorTitulo("Ir al supermercado")).toBeFalsy;
        expect((tareaCrud.obtenerTareaPorTitulo("Nuevo titulo"))!.obtenerId).toBe(1);
        expect((tareaCrud.obtenerTareaPorId(1))!.obtenerTitulo).toEqual("Nuevo titulo");
    })

})

