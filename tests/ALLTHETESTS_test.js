const Chance = require('chance');
const chance = new Chance();

const RegisterPage = require('../pages/RegisterPage');
const LoginPage = require('../pages/LoginPage');
const ArticlePage = require('../pages/ArticlePage');
const HomePage = require('../pages/HomePage');

Feature("RealWorld App E2E Tests")
  .tag('@e2e')
  .retry(1); // optional retry if flaky

// Hooks for reporting
Before(({ I }) => {
  I.say("Starting a new test scenario");
});

After(({ I }) => {
  I.say("Scenario finished, taking a screenshot");
  I.saveScreenshot(`output/${Date.now()}.png`);
});

Scenario("should allow a new user to register and log in", ({ I }) => {
  const user = {
    username: chance.first() + chance.last() + chance.animal(),
    email: chance.email(),
    password: "Password123!",
  };

  RegisterPage.goto();
  RegisterPage.register(user);

  HomePage.seeUser(user.username);
});

Scenario("should allow a new user to register and log out", ({ I }) => {
  const user = {
    username: chance.first() + chance.last() + chance.animal(),
    email: chance.email(),
    password: "Password123!",
  };

  RegisterPage.goto();
  RegisterPage.register(user);

  HomePage.seeUser(user.username);
  HomePage.logout();
});

Scenario("should allow a logged-in user to create and delete an article", async ({ I }) => {
  const user = {
    username: chance.first() + chance.last() + chance.animal(),
    email: chance.email(),
    password: "Password123!",
  };

  const article = {
    title: `My New Article: ${chance.sentence({ words: 3 })}`,
    description: chance.sentence({ words: 8 }),
    body: chance.paragraph({ sentences: 5 }),
    tags: "codeceptjs, playwright, automated-test",
  };

  // Register user
  RegisterPage.goto();
  RegisterPage.register(user);

  HomePage.seeUser(user.username);
  HomePage.goToNewArticle();

  // Create article
  ArticlePage.createArticle(article);

  // Delete article
  ArticlePage.deleteArticle();
  HomePage.verifyArticleNotVisible(article.title);
});
