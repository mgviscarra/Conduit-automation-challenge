const { I } = inject();

module.exports = {
  fields: {
    title: 'Article Title',
    description: 'input[placeholder="What\'s this article about?"]',
    body: 'textarea[formcontrolname="body"]',
    tags: 'Enter tags',
  },
  publishButton: 'Publish Article',
  deleteButton: '.btn.btn-sm.btn-outline-danger',

  createArticle(article) {
    I.fillField(this.fields.title, article.title);
    I.fillField(this.fields.description, article.description);

    I.waitForElement(this.fields.body, 10);
    I.click(this.fields.body);
    I.type(article.body, this.fields.body);

    const articleTags = article.tags.split(",");
    articleTags.forEach(tag => {
      I.fillField(this.fields.tags, tag.trim());
      I.pressKey("Enter");
    });

    I.click(this.publishButton);
    I.waitForText(article.title, 10, 'h1');
    I.see(article.title, 'h1');
  },

  deleteArticle() {
    I.waitForVisible(this.deleteButton, 10);
    I.click(this.deleteButton);
  }
};
