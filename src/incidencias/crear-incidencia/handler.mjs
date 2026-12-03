import { json, responderErrorHttp } from '../../http/respuesta.mjs';
import { crearIncidenciaService } from './service.mjs';

export async function handler(incidencia) {
  const esHttp = Boolean(incidencia?.requestContext?.http);
  try {
    const { id, actuacionId, descripcion, prioridad, ubicacion } = esHttp ? JSON.parse(incidencia.body) : (incidencia ?? {});
    const resultado = await crearIncidenciaService(id, actuacionId, descripcion, prioridad, ubicacion);
    return esHttp ? json(201, resultado) : resultado;
  } catch (error) {
    if (esHttp) return responderErrorHttp(error);
    throw error;
  }
}
