Cypress.Commands.add('compareSumPrice', () => {
    const pruductSum = 'html > body > main > div:nth-of-type(4) > form > div:nth-of-type(3) > p:nth-of-type(3) > span > span';
    const deliveryFee = 'html > body > main > div:nth-of-type(4) > form > div:nth-of-type(3) > p:nth-of-type(2) > span > span';
    let number1, number2, number3, productSum = 0;

    return cy.get(pruductSum).invoke('text')
        .then(text1 => {
            number1 = parseFloat(text1.replace(/[^\d.-]/g, ''));
            return cy.get(deliveryFee).invoke('text');
        })
        .then(text2 => {
            number2 = parseFloat(text2.replace(/[^\d.-]/g, ''));
            number3 = number1 - number2;

            return cy.get('.cart-list .cart-item').each($item => {
                const priceText = $item.find('.price-p').text().trim();
                const price = parseFloat(priceText.replace(/[^\d.]/g, ''));
                productSum += price;
            });
        })
        .then(() => {
            if (productSum === number3) {
                cy.log("ჯამი ემთხვევა პროდუქტის ფასების საერთო ღირებულებას")
            } else {
                cy.log("ჯამი არ ემთხვევა პროდუქტის ფასების საერთო ღირებულებას")
            }

        });
});



Cypress.Commands.add('VisitSite', () => {
    cy.visit('https://testzootopia.loremipsum.ge/ka');
    cy.get('.menu-pop > .rprof').click()
});



Cypress.Commands.add('Login', () => {
    cy.VisitSite()
    cy.get(':nth-child(5) > .imail').type('test2222@gmail.com')
    cy.get('.ipass').type('Testest_333')
    cy.get('.avtorization > .input-shablon > .form-button').click()
    cy.get('a.iprof p').should('have.text', 'ჩემი გვერდიპროფილი');
});



Cypress.Commands.add('Logout', () => {
    cy.get('.menu-pop > .iprof').click()
    cy.get('.logout-mobile').click()
    cy.get('.menu-pop > .rprof').click()
});



Cypress.Commands.add('LoginErrorMessage', () => {
    cy.get('body > div:nth-of-type(4) > form > div:nth-of-type(1) > div > div')
        .should('contain.text', 'არასწორი ელ.ფოსტა ან პაროლი');
});




Cypress.Commands.add('AddProduct', () => {
    cy.get('.pug > .seepro').click()
    //produqtebis damateba
    cy.get(':nth-child(1) > .price-cart > .product-cart').click()
    cy.get(':nth-child(2) > .price-cart > .product-cart').click()
    cy.get(':nth-child(6) > .price-cart > .product-cart').click()
});




Cypress.Commands.add('DeleteProductFromCart', () => {
    cy.get('main > div:nth-of-type(4) > div:first-of-type > div > div:first-of-type > figure > a > svg > g > circle').click()
});



Cypress.Commands.add('RegisterPage', () => {
    cy.VisitSite()
    cy.get('.input-shablon > p > a').click()
});



Cypress.Commands.add('RegisterRandName', () => {
    const letters = 'abcdefghijklmnopqrstuvwxyz';
    let result = '';
    for (let i = 0; i < 10; i++) {
        result += letters.charAt(Math.floor(Math.random() * letters.length));
    }


    cy.get(':nth-child(1) > .ismile').type(result)
});


Cypress.Commands.add('RegisterRandMail', () => {
    const lettersMail = 'abcdefghijklmnopqrstuvwxyz';
    let resultMail = '';
    for (let i = 0; i < 12; i++) {
        resultMail += lettersMail.charAt(Math.floor(Math.random() * lettersMail.length));
    }
    cy.get(':nth-child(2) > .imail').type(resultMail + '@gmail.com')
});



Cypress.Commands.add('RegisterRandPinAndPhone', () => {
    const randomNumber = Math.floor(1000000000 + Math.random() * 9000000000);
    const randomNumber2 = Math.floor(1000000000 + Math.random() * 9000000000);

    cy.get('.ipir').type(`${randomNumber}`);
    cy.get(':nth-child(4) > .itel').type(`${randomNumber2}`);
});


Cypress.Commands.add('RegisterRandPassword', () => {
    const randomNum = Math.floor(1000000000 + Math.random() * 9000000000);

    cy.get(':nth-child(5) > .ipass').type('paroli' + randomNum)
    cy.get('.reg-form-left > :nth-child(6) > .ipass').type('paroli' + randomNum)
});



Cypress.Commands.add('RegisterApprove', () => {
    cy.get('body > main > div:nth-of-type(2) > form > div:nth-of-type(2) > label > svg').click()
    cy.get('.regsub').click()
});



Cypress.Commands.add('getRandomEmail', () => {
    const email = `user_${Date.now()}@test.com`;
    return cy.wrap(email);
});


Cypress.Commands.add('getRandomPassword', () => {
    const randomNumP = Math.floor(1000000000 + Math.random() * 9000000000);
    const password = `user_` + randomNumP;
    return cy.wrap(password);
});


Cypress.Commands.add('getRandomName', () => {
    const randomName = Math.floor(1000000000 + Math.random() * 9000000000);
    const name = `user_` + randomName;
    return cy.wrap(name);
});



Cypress.Commands.add('getLongName', () => {
    let longName = 'user_';
    for (let i = 0; i < 12; i++) {
        const randomDigit = Math.floor(Math.random() * 10);
        longName += randomDigit;
    }
    return cy.wrap(longName);
});


//qa