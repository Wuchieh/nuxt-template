// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    build: { transpile: ['vuetify'] },

    compatibilityDate: '2026-07-23',

    devtools: { enabled: false },

    // when enabling ssr option you need to disable inlineStyles and maybe devLogs
    features: {
        devLogs: false,
        inlineStyles: false,
    },

    i18n: {
        defaultLocale: 'zh-TW',
        locales: [
            {
                code: 'zh-TW',
                file: 'tw.ts',
                language: 'zh-TW',
                name: '繁體中文',
            },
            {
                code: 'en-US',
                file: 'en.ts',
                language: 'en-US',
                name: 'English',
            },
        ],
        strategy: 'prefix_except_default',
        // 未帶語系前綴的路徑也依偵測到的語系導向，例如 /page -> /en-US/page
        detectBrowserLanguage: { redirectOn: 'no prefix' },
        vueI18n: './i18n.config.ts',
    },

    modules: [
        '@nuxt/fonts',
        'vuetify-nuxt-module',
        '@nuxtjs/i18n',
        '@unocss/nuxt',
        '@pinia/nuxt',
    ],

    postcss: {
        plugins: {
            'cssnano': {},
            'postcss-nested': {},
            'postcss-pxtorem': {
                exclude: /node_modules/i,
                minPixelValue: 1,
                propList: ['*'],
                // 更正插件名稱
                rootValue: 16,
            },
        },
    },

    unocss: { nuxtLayers: true },

    vite: { ssr: { noExternal: ['vuetify'] } },

    vuetify: {
        moduleOptions: {
            // use vuetify default color
            // cascadeLayers: [
            //     'uno-theme',
            //     'uno-base',
            //     'vuetify-core',
            //     'vuetify-components',
            //     'vuetify-overrides',
            //     'vuetify-utilities',
            //     'uno-typography',
            //     'uno-shortcuts',
            //     'uno-default',
            //     'uno-utilities',
            //     'vuetify-final',
            // ],

            ssrClientHints: {
                prefersColorScheme: true,
                prefersColorSchemeOptions: { useBrowserThemeOnly: false },
                prefersReducedMotion: true,
                reloadOnFirstRequest: false,

                viewportSize: true,
            },

            styles: { configFile: 'assets/vuetify/settings.scss' },
        },
    },
});
