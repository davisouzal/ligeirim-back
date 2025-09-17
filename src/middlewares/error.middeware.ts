import { type FastifyReply, type FastifyRequest, type FastifyError } from 'fastify';

export default function errorHandler(
    error: FastifyError,
    request: FastifyRequest,
    reply: FastifyReply
): void {
    // if(error !instanceof Error){
    // } else {
    console.error(error);
    reply.code(500).send({ message: error.message });
    // }
}