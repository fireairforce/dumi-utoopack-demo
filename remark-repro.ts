import type { Plugin } from 'unified';

// enum ReproMode {
//   Enabled = 'enabled',
// }

const remarkRepro: Plugin = () => {
  // const mode = ReproMode.Enabled;

  return tree => tree;
};

export default remarkRepro;
