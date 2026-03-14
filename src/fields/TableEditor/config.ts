import type { Block } from 'payload'

export const TableBlock: Block = {
  slug: 'table',
  interfaceName: 'TableBlock',
  fields: [
    {
      name: 'tableData',
      type: 'json',
      admin: {
        components: {
          Field: '@/fields/TableEditor/TableEditor',
        },
      },
    },
  ],
}
