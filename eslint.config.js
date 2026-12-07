import local from "./eslint.rules.config.js";
import stylistic from "@stylistic/eslint-plugin";
import TSEslintParse from "@typescript-eslint/parser";
import perfectionist from "eslint-plugin-perfectionist";
import TSEslint from "@typescript-eslint/eslint-plugin";

export default [{
    ignores: [
        "dist/**",
        "public/**",
        "vendor/**",
        "node_modules/**",
    ],
}, {
    name: "eslint",
    files: [
        "**/*.js",
        "**/*.jsx",
        "**/*.ts",
        "**/*.tsx"
    ],
    ignores: [
        "**/*.config.js",
    ],
    languageOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
        parser: TSEslintParse,
        parserOptions: {
            ecmaFeatures: {
                jsx: true,
            },
            tsconfigRootDir: import.meta.dirname,
            project: "./tsconfig.json",
        },
    },
    plugins: {
        stylistic,
        perfectionist,
        "@typescript-eslint": TSEslint,
        local,
    },
    rules: {
        //Typescript
        "stylistic/semi": ["error"],
        "stylistic/indent": ["error", 4],
        "stylistic/quotes": ["error", "double"],
        "stylistic/block-spacing": ["error", "always"],
        "local/curly-spacing": ["error", {
            overrides: {
                "{}": { singleLine: { spacing: "always" } },
                "[]": "off",
                "()": "off",
                "<>": "off",
            },
        }],
        "stylistic/no-multi-spaces": ["error", {
            ignoreEOLComments: false,
            exceptions: { JSXAttribute: true }
        }],

        //JSX
        "stylistic/jsx-max-props-per-line": ["error", { "maximum": 1 }],
        "stylistic/jsx-tag-spacing": ["error", {
            closingSlash: "never",
            afterOpening: "never",
            beforeClosing: "never",
            beforeSelfClosing: "never",
        }],
        "stylistic/jsx-closing-bracket-location": ["error", "after-props"],
        "perfectionist/sort-jsx-props": ["error", {
            ignoreCase: true,
            locales: [],
            groups: [
                "shorthand-prop",
                "multiline-prop",
                "prop",
                "shorthand-callback",
                "multiline-callback",
                "callback",
            ],
            customGroups: [
                {
                    groupName: "shorthand-callback",
                    elementNamePattern: "^on[A-Z]",
                    modifiers: ["shorthand"],
                },
                {
                    groupName: "multiline-callback",
                    elementNamePattern: "^on[A-Z]",
                    modifiers: ["multiline"],
                },
                {
                    groupName: "callback",
                    elementNamePattern: "^on[A-Z]",
                },
            ],
        }],
        "stylistic/jsx-curly-brace-presence": ["error", "never"]
    },
}];
