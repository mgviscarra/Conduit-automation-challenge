const { I } = inject();

module.exports = {
  fields: {
    username: 'Username',
    email: 'Email',
    password: 'Password',
  },
  submitButton: 'button.btn-primary',

  goto() {
    I.amOnPage('/#/register');
  },

  register(user) {
    I.fillField(this.fields.username, user.username);
    I.fillField(this.fields.email, user.email);
    I.fillField(this.fields.password, user.password);
    I.waitForEnabled(this.submitButton, 5);
    I.click(this.submitButton);
  }
};