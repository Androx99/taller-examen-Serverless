import { Entity } from 'dynamodb-toolbox/entity';
import { Table } from 'dynamodb-toolbox/table';
import { item } from 'dynamodb-toolbox/schema/item';
import { number } from 'dynamodb-toolbox/schema/number';
import { string } from 'dynamodb-toolbox/schema/string';
import { db, TABLA_INCIDENCIAS_FCI } from '../../datos/dynamo.mjs';

const tablaIncidencias = new Table({
  name: TABLA_INCIDENCIAS_FCI,
  documentClient: db,
  partitionKey: { name: 'INCIDENCIA_ID', type: 'number' },
  sortKey: { name: 'ACTUACION_ID', type: 'string' }
});

export const MODELO_INCIDENCIA = new Entity({
  name: 'Incidencia',
  table: tablaIncidencias,
  entityAttribute: false,
  timestamps: false,
  schema: item({
    id: number({ big: true }).key().savedAs('INCIDENCIA_ID'),
    actuacionId: string().key().savedAs('ACTUACION_ID'),
    descripcion: string().savedAs('DESCRIPCION'),
    prioridad: number().optional().savedAs('PRIORIDAD'),
    ubicacion: string().optional().savedAs('UBICACION')
  })
});
