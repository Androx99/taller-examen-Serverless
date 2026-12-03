import { PutItemCommand } from 'dynamodb-toolbox/entity/actions/put';
import { MODELO_ACTUACION } from '../models/actuacion.model.mjs';

export async function crearActuacionRepository(id, nombre, duracionMinutos, escenario) {
  const actuacion = {
    id,
    nombre,
    duracionMinutos,
    escenario
  };

  const comando = MODELO_ACTUACION.build(PutItemCommand)
    .item(actuacion)
    .options({
      condition: { attr: 'id', exists: false }
    });

  await comando.send();
}
