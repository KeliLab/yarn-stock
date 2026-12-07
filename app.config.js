const baseUrl = process.env.EXPO_BASE_PATH || '';
module.exports = ({ config }) => ({ ...config, experiments: { ...(config.experiments || {}), baseUrl } });
