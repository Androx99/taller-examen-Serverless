import { Entity } from 'dynamodb-toolbox/entity';
import { Table } from 'dynamodb-toolbox/table';
import { item } from 'dynamodb-toolbox/schema/item';
import { string } from 'dynamodb-toolbox/schema/string';
import { number } from 'dynamodb-toolbox/schema/number';
import { db, TABLA_Actuacion_FCI } from '../../datos/dynamo.mjs';

const TABLA_MODELO_ACTUACION = new Table({
  name: TABLA_ACTUACION_FCI,
  documentClient: db,
  partitionKey: { name: 'EVENT_ID', type: 'number' }
});

export const MODELO_ACTUACION = new Entity({
  name: 'Actuacion',
  table: tablaActuaciones,
  entityAttribute: false,
  timestamps: false,
  schema: item({
    id: number({ big: true }).key().savedAs('ACTUACION_ID'),
    nombre: string().savedAs('NOMBRE'),
    duracionMinutos: number().savedAs('DURACION_MINUTOS'),
    escenario: string().savedAs('ESCENARIO')
  })
});
