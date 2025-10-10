const appContext = require('../schemas/appContext.json');

const config = {
  ...appContext.exchange_parameters,
  project: appContext.project,
  version: appContext.version,
  description: appContext.description,
  jurisdiction: appContext.jurisdiction,
  compliance: appContext.compliance_references,
  security: appContext.security_standards,
};

module.exports = config;