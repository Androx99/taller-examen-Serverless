import { crearActuacionRepository } from './repository.mjs';

export async function crearActuacionService(id, nombre, duracionMinutos, escenario) {
  if (!Number.isSafeInteger(id) || id < 1) {
    throw new Error('Indica un ID de evento entero positivo');
  }
  if (typeof nombre !== 'string' || nombre.trim() === '') {
    throw new Error('Escribe un nombre para la actuacion');
  }

  await crearEventoRepository(id, nombre, duracionMinutos, escenario);
  return { id, nombre, duracionMinutos, escenario };
}
