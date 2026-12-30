import astro from 'eslint-plugin-astro';
import tseslint from 'typescript-eslint';

export default [
  {
    ignores: [
      'dist/**',
      '.astro/**',
      '.yarn/**',
      '.yarn-bootstrap.cjs',
      'public/**',
      'test-results/**',
      '.lhci/**',
    ],
  },
  ...tseslint.configs.recommended,
  ...astro.configs.recommended,
];
