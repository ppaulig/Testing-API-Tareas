import request from "supertest";
import Server from "../../app";
import TareaCrudMock from "../../models/implementations/tareaCrudMock";
import { Tarea } from "../../models/tarea";

// Mock del modelo que simula una base de datos en memoria
jest.mock("../../models/implementations/tareaCrudMock", () => ({
  agregarTarea: jest.fn(),
  obtenerTareaPorId: jest.fn(),
  obtenerTareas: jest.fn(),
  eliminarTarea: jest.fn(),
  modificarTarea: jest.fn(),
}));

const mockedCrud = TareaCrudMock as jest.Mocked<typeof TareaCrudMock>;

let app: any;
let server: Server;

describe("Tests de integración de la ruta /tareas (con modelo mockeado)", () => {
    beforeAll(() => {
        server = new Server(3000);
        app = server.app;
    });

    beforeEach(() => {
        jest.clearAllMocks();
    });


    test("GET /tareas: Obtiene todas las tareas", async () => {
        // Arrange
        mockedCrud.obtenerTareas.mockResolvedValue([new Tarea("Ir al supermercado", "Comprar ingredientes para una pastafrola."), new Tarea("Limpiar la casa", "Arrancar limpiando desde el garage hasta el lavadero", true)]);
        //Act
        const res = await request(app).get("/tareas");
        // Assert
        expect(res.status).toBe(200);
        expect(res.body).toHaveLength(2);
        expect(res.body[0].titulo).toBe("Ir al supermercado");
        expect(mockedCrud.obtenerTareas).toHaveBeenCalled();
    });

    test("GET /tareas/:id: Obtiene la tarea correspondiente al id", async () => {
        // Arrange
        const tarea = new Tarea("Ir al supermercado", "Comprar ingredientes para una pastafrola.");
        tarea.establecerId("1"); 
        mockedCrud.obtenerTareaPorId.mockResolvedValue(tarea);
        // Act
        const res = await request(app).get("/tareas/1");
        // Assert
        expect(res.status).toBe(200);
        expect(res.body.titulo).toBe("Ir al supermercado");
        expect(res.body.id).toBe("1");
        expect(mockedCrud.obtenerTareaPorId).toHaveBeenCalledWith("1");
    });

    test("GET /tareas/:id: Devuelve status 404 si intentamos buscar una tarea con un id inexistente.", async () => {
        // Arrange
        mockedCrud.obtenerTareaPorId.mockResolvedValue(undefined);
        // Act
        const res = await request(app).get("/tareas/100");
        // Assert
        expect(res.status).toBe(404);
        expect(res.body).toEqual({ message: "No existe una tarea con el ID ingresado."})
        expect(mockedCrud.obtenerTareaPorId).toHaveBeenCalledWith("100");
    });

    test("GET /tareas/:id: Devuelve status 500 si ocurre un error interno", async () => {
        mockedCrud.obtenerTareaPorId.mockRejectedValue(new Error("Fallo inesperado en la Base de datos"));

        const res = await request(app).get("/tareas/1");

        expect(res.status).toBe(500);
        expect(res.body.message).toBe("Ha ocurrido un problema al intentar buscar la tarea.");
    });

    test("POST /tareas: Crea una nueva tarea", async () => {
        // Arrange
        mockedCrud.agregarTarea.mockImplementation(() => {});
        // Act
        const res = await request(app).post("/tareas").send({ titulo: "Ir al supermercado", descripcion: "Comprar ingredientes para una pastafrola." });
        // Assert
        expect(res.status).toBe(201);
        expect(mockedCrud.agregarTarea).toHaveBeenCalledWith("Ir al supermercado", "Comprar ingredientes para una pastafrola.", undefined);
    });

    test("POST /tareas: Devuelve status 400 si no se envia ningun dato", async () => {
        const res = await request(app).post("/tareas").send({});
        expect(res.status).toBe(400);
        expect(res.body.message).toBe("Debe ingresar un titulo y una descripcion para crear la tarea.");
    });

    test("PUT /tareas/:id: Modifica la tarea correspondiente al id", async () => {
        // Arrange
        mockedCrud.modificarTarea.mockImplementation(() => {});
        // Act
        const res = await request(app).put("/tareas/1").send({ titulo: "Nuevo título" });
        // Assert
        expect(res.status).toBe(200);
        expect(mockedCrud.modificarTarea).toHaveBeenCalledWith("1", "Nuevo título", undefined, undefined);
    });

    test("PUT /tareas/:id: Devuelve status 400 si no se envían cambios", async () => {
        const res = await request(app).put("/tareas/1").send({});
        expect(res.status).toBe(400);
        expect(res.body.message).toBe("Debe ingresar al menos un cambio para para modificar la tarea.");
    });


    test("DELETE /tareas/:id: Elimina la tarea correspondiente al id", async () => {
        // Arrange
        mockedCrud.eliminarTarea.mockImplementation(() => {});
        // Act
        const res = await request(app).delete("/tareas/1");
        // Assert
        expect(res.status).toBe(200);
        expect(mockedCrud.eliminarTarea).toHaveBeenCalledWith("1");
    });

    test("DELETE /tareas/:id: Devuelve status 500 si ocurre un error interno", async () => {
        mockedCrud.eliminarTarea.mockImplementation(() => { throw new Error("Fallo inesperado en la Base de datos");});

        const res = await request(app).delete("/tareas/1");

        expect(res.status).toBe(500);
        expect(res.body.message).toBe("Ha ocurrido un problema al intentar eliminar la tarea.");
        expect(res.body.error).toBe("Fallo inesperado en la Base de datos");
    });

});
