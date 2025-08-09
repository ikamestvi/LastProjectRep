import fixData from '../fixtures/fixButtons.json';


describe('Login user', () => {
    beforeEach(() => {
        cy.Login()
    })


    it('cartAddProduct', () => {
        cy.AddProduct()
        cy.get(fixData.cartButton).click()
        cy.get(fixData.cartProducts).should('be.visible')
    })


    it('cartAddSameProduct', () => {
        cy.AddProduct()
        cy.get('.logo > img').click()
        cy.AddProduct()
        cy.get(fixData.cartButton).click()
        cy.get(fixData.cartProducts).should('not.exist')
    })


    it('cartDeleteProduct', () => {
        cy.AddProduct()
        cy.get(fixData.cartButton).click()
        cy.DeleteProductFromCart()
        cy.DeleteProductFromCart()
        cy.DeleteProductFromCart()
        cy.get(fixData.cartProducts).should('not.exist')
    })



    it('newUserEmptyCart', () => {
        cy.get(fixData.cartButton).click()
        cy.get(fixData.cartProducts).should('not.exist')
    })



    it('cartSumProduct', () => {
        cy.AddProduct()
        cy.get(fixData.cartButton).click()
        cy.compareSumPrice();
    })


    it('cartDeliveryFee', () => {
        cy.AddProduct()
        cy.get(fixData.cartButton).click()
        cy.get(fixData.cartCitySelect).click()
        cy.get(fixData.cartCityChoose).click()
        cy.get(fixData.cartDeliveryFee).should('contain.text', '30')
    })



    it('takeProductInShop', () => {
        cy.AddProduct()
        cy.get(fixData.cartButton).click()
        cy.get(fixData.cartTakeFromShopButton).click()
        cy.get(fixData.cartDeliveryFee).should('contain.text', '0')
    })


    it('saveProductInCart', () => {
        cy.AddProduct()
        cy.Logout()
        cy.Login()
        cy.get(fixData.cartButton).click()
        cy.document().then((doc) => {
            const el = doc.querySelector(fixData.cartProducts);
            if (!el) {
                cy.log(fixData.cartError);
            } else {
                cy.log(fixData.cartNotError);
            }
        });
    })
})

