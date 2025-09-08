const { I } = inject();

module.exports = {
  fields: {
    email: 'Email',
    password: 'Password',
  },
  submitButton: 'button.btn-primary',

  login(user) {
    I.fillField(this.fields.email, user.email);
    I.fillField(this.fields.password, user.password);
    I.click(this.submitButton);
  }
};
