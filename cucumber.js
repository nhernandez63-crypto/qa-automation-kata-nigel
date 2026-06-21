require('dotenv').config();

module.exports = {
  default: {
    formatOptions: {
      snippetInterface: 'async-await'
    },
    format: [
      'summary',
      'html:reporte-cucumber.html'
    ],
    paths: [
      'features/*.feature'
    ],
    require: [
      'support/*.js',
      'step_definitions/*.js'
    ]
  }
};