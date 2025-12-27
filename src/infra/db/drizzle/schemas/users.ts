import { randomUUIDv7 } from 'bun';
import { index, pgTable, text, uuid } from 'drizzle-orm/pg-core';
import { timestamps } from '../helpers/columns.helpers';

export const examples = pgTable(
  'examples',
  {
    id: uuid('id')
      .primaryKey()
      .$defaultFn(() => randomUUIDv7()),
    name: text('name').notNull(),
    ...timestamps,
  },
  (table) => [index('examples_name_idx').on(table.name)],
);
