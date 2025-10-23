import { Worker, isMainThread, parentPort } from 'worker_threads';

if (isMainThread) {
    // This code will run in the main thread
    console.log('Worker thread is starting...');
    const worker = new Worker(__filename);
    worker.on('message', (message) => {
        console.log(`Received from worker: ${message}`);
    });
    worker.postMessage('Start processing financial tasks');
} else {
    // This code will run in the worker thread
    parentPort.on('message', (message) => {
        console.log(`Worker received: ${message}`);
        // Simulate processing tasks
        setTimeout(() => {
            parentPort.postMessage('Financial tasks processed successfully');
        }, 2000);
    });
}