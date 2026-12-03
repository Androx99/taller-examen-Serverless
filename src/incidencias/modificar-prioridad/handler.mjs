import { modificarPrioridadService } from './service.mjs';
 
export async function handler(event) {
  const id = Number(event.pathParameters.id);
  const { prioridad } = JSON.parse(event.body);
  try {
    const incidencia = await modificarPrioridadService(id, prioridad);
    return { statusCode: 200, body: JSON.stringify(incidencia) };
  } catch (error) {
    if (error.name === 'ConditionalCheckFailedException') {
      return { statusCode: 404, body: JSON.stringify({ message: 'No existe la incidencia' }) };
    }
    throw error;
  }
}