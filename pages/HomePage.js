const { I } = inject();

module.exports = {
  seeUser(username) {
    I.waitForText(username, 10, '.nav-link');
    I.see(username, '.nav-link');
  },

  goToNewArticle() {
    I.click('New Article');
  },

  verifyArticleNotVisible(title) {
    I.amOnPage('/');
    I.dontSee(title);
  },
  
  logout(){
     I.click("Settings");
     I.click("Or click here to logout.");
     I.see("Sign in", ".nav-link");
  }
};
