import { json, responderErrorHttp } from '../../http/respuesta.mjs';
import { buscarActuacionService } from './actuacion.mjs';

export async function buscarActuacionHandler(event) {
  const esHttp = Boolean(event?.requestContext?.http);
  try {
    const id = esHttp ? Number(event.pathParameters.id) : event?.id;
    if (!Number.isSafeInteger(id) || id < 1) {
      throw new Error('Indica un ID de actuacion entero positivo');
    }

    const actuacion = await buscaractuacionService(id);
    if (esHttp && !actuacion) return json(404, { message: 'actuacion no encontrada' });
    return esHttp ? json(200, actuacion) : actuacion;
  } catch (error) {
    if (esHttp) return responderErrorHttp(error);
    throw error;
  }
}
