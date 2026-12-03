import { crearIncidenciaRepository } from './repository.mjs';

export async function crearIncidenciaService(id, actuacionId, descripcion, prioridad, ubicacion) {
    await crearIncidenciaRepository(id, actuacionId, descripcion, prioridad, ubicacion);
  return { id, actuacionId, descripcion, prioridad, ubicacion };
}
