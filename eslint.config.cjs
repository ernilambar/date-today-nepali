const defaultConfig = require( '@wordpress/scripts/config/eslint.config.cjs' );

module.exports = [
	...defaultConfig,
	{
		languageOptions: {
			globals: {
				wp: true,
				ajaxurl: true,
				DTN_POSTS: true,
				jQuery: true,
			},
		},
		settings: {
			react: {
				version: '18.0',
			},
		},
		rules: {
			'import/no-unresolved': 'off',
			'jsdoc/require-param-type': 'off',
			'no-duplicate-imports': 'off',
			'no-unused-vars': 'warn',
			'no-console': 'warn',
			'no-alert': 'error',
			'vars-on-top': 'warn',
		},
	},
];
