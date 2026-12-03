import { NoEncontradoError } from '../errores.mjs';
import { buscarActuacionService } from '../../eventos/buscar-actuacion/service.mjs';
import { listarIncidenciaRepository } from './repository.mjs';

export async function listarIncidenciaService({ actuacionId, id }) {
  const actuacion = await buscarActuacionService(actuacionId);
  if (!actuacion) throw new NoEncontradoError('Evento no encontrado');

  const registration = await listarIncidenciaRepository(actuacionId, id);
  return {
    actuacionId: actuacion.id,
    registration
  };
}
