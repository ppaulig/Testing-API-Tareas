import { TareaCrudMock } from "../../models/implementations/tareaCrudMock";

describe("Prueba TDD para el Modelo (mock de base de datos)", () => {

    let tareaCrud:TareaCrudMock;
    beforeEach(() => {
        tareaCrud = new TareaCrudMock();
    })

    test("Agregar nuevas tareas", async () => {
        // Act
        tareaCrud.agregarTarea("Ir al supermercado", "Comprar ingredientes para una pastafrola.");
        tareaCrud.agregarTarea("Limpiar la casa", "Arrancar limpiando desde el garage hasta el lavadero");
        // Assert
        expect((await tareaCrud.obtenerTareaPorId("1"))?.obtenerTitulo()).toEqual("Ir al supermercado");
        expect((await tareaCrud.obtenerTareaPorId("2"))?.obtenerTitulo()).toEqual("Limpiar la casa");
    })

    test("Obtener todas las tareas", async () => {
        // Arrange
        tareaCrud.agregarTarea("Ir al supermercado", "Comprar ingredientes para una pastafrola.");
        tareaCrud.agregarTarea("Limpiar la casa", "Arrancar limpiando desde el garage hasta el lavadero");
        // Act
        const arregloTareas = await tareaCrud.obtenerTareas();
        // Assert
        expect(arregloTareas.length).toBe(2);
        expect(arregloTareas[1]!.obtenerId()).toBe("2");
        expect(arregloTareas[0]!.obtenerTitulo()).toEqual("Ir al supermercado");
    })

    test("Obtener tarea por el titulo", async () => {
        // Arrange
        tareaCrud.agregarTarea("Ir al supermercado", "Comprar ingredientes para una pastafrola.");
        tareaCrud.agregarTarea("Limpiar la casa", "Arrancar limpiando desde el garage hasta el lavadero");
        // Act
        const tarea = await tareaCrud.obtenerTareaPorTitulo("Limpiar la casa");
        // Assert
        expect(tarea!.obtenerId()).toBe("2");
        expect(tarea!.obtenerTitulo()).toEqual("Limpiar la casa");
    })

    test("Eliminar tarea por id", async () => {
        // Arrange
        tareaCrud.agregarTarea("Ir al supermercado", "Comprar ingredientes para una pastafrola.");
        tareaCrud.agregarTarea("Limpiar la casa", "Arrancar limpiando desde el garage hasta el lavadero");
        const arregloTareas1 = [ ... await tareaCrud.obtenerTareas()]; 
        // Act
        tareaCrud.eliminarTarea("1"); // Debe eliminar la tarea del supermercado
        const arregloTareas2 = await tareaCrud.obtenerTareas();
        // Assert
        expect(arregloTareas1.length).toBe(2);
        expect(arregloTareas2.length).toBe(1);
        expect(arregloTareas2[0]!.obtenerTitulo()).toEqual("Limpiar la casa");
        expect(await tareaCrud.obtenerTareaPorId("1")).toBeFalsy();
    })

    test("Modificar tarea por id", async () => {
        // Arrange
        tareaCrud.agregarTarea("Ir al supermercado", "Comprar ingredientes para una pastafrola.");
        // Act
        tareaCrud.modificarTarea("1", "Nuevo titulo", "Nueva descripcion", true);
        // Assert
        expect(await tareaCrud.obtenerTareaPorTitulo("Ir al supermercado")).toBeFalsy();
        expect((await tareaCrud.obtenerTareaPorTitulo("Nuevo titulo"))!.obtenerId()).toBe("1");
        expect((await tareaCrud.obtenerTareaPorId("1"))!.obtenerTitulo()).toEqual("Nuevo titulo");
    })
})