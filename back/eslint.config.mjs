// @ts-check
import eslint from '@eslint/js'
import tseslint from 'typescript-eslint'
import globals from 'globals'
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended'

export default [
    {
        ignores: ['eslint.config.mjs'],
    },

    eslint.configs.recommended,
    eslintPluginPrettierRecommended,

    {
        languageOptions: {
            globals: {
                ...globals.node,
                ...globals.jest, 
            },
            sourceType: 'commonjs',
            parserOptions: {
                projectService: true, 
                tsconfigRootDir: import.meta.dirname,
            },
        },
        rules: {
            'prettier/prettier': [
                'error',
                {
                    endOfLine: 'auto',
                    semi: false,
                    singleQuote: true,
                    tabWidth: 4,
                    trailingComma: 'es5',
                },
            ],
        },
    },
]
