class ProductsPage {
  constructor(page) {
    this.page = page;
    this.cartButton = page.locator('.shopping_cart_link');
  }

  async addProductToCart(productName) {
    await this.page.locator(`text=${productName}`).click();
    await this.page.locator('button[id^="add-to-cart"]').click();
  }

  async goToCart() {
    await this.cartButton.click();
  }
}

module.exports = ProductsPage;

