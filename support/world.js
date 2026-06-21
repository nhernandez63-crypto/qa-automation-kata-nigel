const { setWorldConstructor, setDefaultTimeout } = require('@cucumber/cucumber');

setDefaultTimeout(120000);

class CustomWorld {
  constructor() {
    this.token = '';
    this.response = null;
    this.browser = null;
    this.page = null;
    this.loginPage = null;
    this.contactId = null;
  }
}

setWorldConstructor(CustomWorld);