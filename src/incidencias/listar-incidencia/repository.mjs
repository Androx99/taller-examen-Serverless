import { GetItemCommand } from 'dynamodb-toolbox/entity/actions/get';
import { MODELO_INCIDENCIA } from '../models/incidencia.model.mjs';

export async function consultarIncidenciaRepository(actuacionId, id) {
  const { Item } = await MODELO_INSCRIPCION.build(GetItemCommand)
    .key({ actuacionId, id })
    .options({ consistent: true })
    .send();

  return Item ?? null;
}
