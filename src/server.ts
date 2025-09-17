import fastify, { type FastifyInstance } from 'fastify';
import dotenv from 'dotenv';
import errorHandler from './middlewares/error.middeware.js';
import routes from './routes/all.routes.js';

dotenv.config();
const PORT = Number(process.env.SERVER_PORT) || 5000;

const app: FastifyInstance = fastify();

app.setErrorHandler(errorHandler);
app.register(routes, { prefix: '/api/v1' });

app.listen(
    {
        port: PORT,
    },
    (err, address) => {
        if (err) {
            app.log.error(err);
            process.exit(1);
        }
        console.log(`Server listening at ${address}`);
    }
);