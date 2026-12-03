import { buscarActuacionRepository } from './repository.mjs';

export function buscarActuacionService(id) {
  return buscarActuacionRepository(id);
}
