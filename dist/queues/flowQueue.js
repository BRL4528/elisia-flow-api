import { Queue, Worker } from 'bullmq';
import { redisConfig } from '../config/redis';
export const flowQueue = new Queue('flow-execution', {
    connection: redisConfig,
});
export const flowWorker = new Worker('flow-execution', async (job) => {
    console.log(`Executing flow job ${job.id} with data:`, job.data);
    // Aqui viria a lógica de execução do fluxo passo a passo
    // conforme descrito no item 4 do prompt
    return { status: 'completed', flowId: job.data.flowId };
}, { connection: redisConfig });
flowWorker.on('completed', (job) => {
    console.log(`Job ${job.id} has completed!`);
});
flowWorker.on('failed', (job, err) => {
    console.log(`Job ${job?.id} has failed with ${err.message}`);
});
//# sourceMappingURL=flowQueue.js.map