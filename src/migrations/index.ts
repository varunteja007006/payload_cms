import * as migration_20260402_171847_localization from './20260402_171847_localization';

export const migrations = [
  {
    up: migration_20260402_171847_localization.up,
    down: migration_20260402_171847_localization.down,
    name: '20260402_171847_localization'
  },
];
