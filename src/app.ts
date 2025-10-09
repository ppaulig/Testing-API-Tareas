import express, { Request, Response } from 'express';
import cors from 'cors';
//import taskRoute from './routes/task.routes';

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
        //this.app.use("/tasks",taskRoute);
        // this.app.use( "/categories",categoryRoute);
        // this.app.use("/products",productRouote)
        // this.app.use("/restart",restartRoute);
    }

    start(callback: () => void) {
        this.app.listen(this.port, callback);
    }
}
export default Server;