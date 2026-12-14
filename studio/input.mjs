export const MAX_INPUT=1048576;
export async function readInput(stream){const chunks=[];let size=0;for await(const chunk of stream){const b=Buffer.from(chunk);size+=b.length;if(size>MAX_INPUT)throw Error('Input exceeds 1 MiB');chunks.push(b)}return new TextDecoder('utf-8',{fatal:true}).decode(Buffer.concat(chunks))}
