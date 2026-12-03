import { json, responderErrorHttp } from '../../http/respuesta.mjs';
import { crearActuacionService } from './service.mjs';

export async function handler(actuacion) {
  const esHttp = Boolean(actuacion?.requestContext?.http);
  try {
    const { id, nombre, duracionMinutos, escenario } = esHttp ? JSON.parse(actuacion.body) : (actuacion ?? {});
    const resultado = await crearActuacionService(id, nombre, duracionMinutos, escenario);
    return esHttp ? json(201, resultado) : resultado;
  } catch (error) {
    if (esHttp) return responderErrorHttp(error);
    throw error;
  }
}
