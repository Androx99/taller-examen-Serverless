import { GetItemCommand } from 'dynamodb-toolbox/entity/actions/get';
import { MODELO_ACTUACION } from '../models/actuacion.model.mjs';

export async function buscarActuacionRepository(id) {
  const { Item } = await MODELO_ACTUACION.build(GetItemCommand)
    .key({ id })
    .options({ consistent: true })
    .send();

  return Item ?? null;
}
