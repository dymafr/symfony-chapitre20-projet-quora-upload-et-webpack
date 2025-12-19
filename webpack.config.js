const Encore = require('@symfony/webpack-encore');
const path = require('path');
const fs = require('fs');
const os = require('os');

if (!Encore.isRuntimeEnvironmentConfigured()) {
    Encore.configureRuntimeEnvironment(process.env.NODE_ENV || 'dev');
}

Encore.setOutputPath('public/build/')
    .setPublicPath('/build')
    .addEntry('app', './assets/app.ts')
    .addStyleEntry('question_show', './assets/styles/question_show.scss')
    .splitEntryChunks()
    .enableSingleRuntimeChunk()
    .cleanupOutputBeforeBuild()
    .copyFiles({
        from: './assets/images',
        pattern: /\.(png|jpg|jpeg|svg|gif)$/,
        to: 'images/[path][name].[ext]',
    })
    .enableBuildNotifications()
    .enableSourceMaps(!Encore.isProduction())
    .enableVersioning(Encore.isProduction())
    .configureBabelPresetEnv((config) => {
        config.useBuiltIns = 'usage';
        config.corejs = '3.38';
    })
    .enableSassLoader()
    .enableTypeScriptLoader()
    .enableVueLoader()
    .configureDevServerOptions((options) => {
        const certPath = path.join(os.homedir(), '.symfony5', 'certs');

        const p12File = path.join(certPath, 'default.p12');

        options.server = {
            type: 'https',
            options: {}
        };

        if (fs.existsSync(p12File)) {
            options.server.options.pfx = fs.readFileSync(p12File);
        } else {
            console.warn('⚠️  Certificats Symfony introuvables dans ' + certPath);
            console.warn('Avez-vous lancé "symfony server:ca:install" ?');
        }
        options.allowedHosts = 'all';
    });

module.exports = Encore.getWebpackConfig();
