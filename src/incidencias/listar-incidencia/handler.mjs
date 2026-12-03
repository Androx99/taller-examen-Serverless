import { json, leerClaveInscripcion, responderError } from '../http/peticion.mjs';
import { consultarInscripcionService } from './service.mjs';

export async function handler(event) {
  try {
    const clave = leerClaveInscripcion(event);
    const resultado = await consultarInscripcionService(clave);
    return json(200, resultado);
  } catch (error) {
    return responderError(error);
  }
}
