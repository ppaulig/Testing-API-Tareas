import express, { Request, Response } from 'express';
import cors from 'cors';
import tareaRoute from './routes/tareaRouter';

class Server {
    public app: express.Application;
    public port: number;

    constructor(port: number) {
        this.port = port;
        this.app = express();
        this.middlewares();
        this.routes();
    }

    middlewares(){
        this.app.use(express.json({limit: '150mb'}));
        this.app.use( cors());
    }

    routes(){
        this.app.get('/health', (req: Request, res: Response) => {
            res.status(200).json({ message: 'API funcionando correctamente' });
        });
        this.app.use("/tareas", tareaRoute);

    }

    start(callback: () => void) {
        this.app.listen(this.port, callback);
    }
}
export default Server;