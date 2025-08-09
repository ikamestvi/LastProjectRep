import fixData from '../fixtures/fixButtons.json';


describe('Login user', () => {
  beforeEach(() => {
    cy.VisitSite()
  })



  it('loginCorrectUser', () => {
    cy.get(fixData.emailField).type(fixData.correctUserEmail)
    cy.get(fixData.passwordField).type(fixData.correctUserPassword)
    cy.get(fixData.authorizationButton).click()
    cy.get(fixData.successfulLoginAssertion).should('have.text', fixData.myProfileLogin);
  })



  it('loginIncorrectPassword', () => {
    cy.get(fixData.emailField).type(fixData.correctUserEmail)
    cy.getRandomPassword().then((password) => {
      cy.get(fixData.passwordField).type(password); 
    });
    cy.get(fixData.authorizationButton).click()
    cy.LoginErrorMessage()
  })



  it('loginUnregisterUser', () => {
    cy.getRandomEmail().then((email) => {
      cy.get(fixData.emailField).type(email); 
    });
    cy.getRandomPassword().then((password) => {
      cy.get(fixData.passwordField).type(password);
    });
    cy.get(fixData.authorizationButton).click()
    cy.LoginErrorMessage()
  })



  it('loginEmptyParameter', () => {
    cy.get(fixData.emailField).type(' ')
    cy.get(fixData.passwordField).type(' ')
    cy.get(fixData.authorizationButton).click()
    cy.LoginErrorMessage()
  })



  it('loginWithCapsLock', () => {
    cy.getRandomEmail().then((email) => {
      const upperEmail = email.toUpperCase();
      cy.get(fixData.emailField).type(upperEmail);
    });
    cy.getRandomPassword().then((password) => {
      const upperPassword = password.toUpperCase();
      cy.get(fixData.passwordField).type(upperPassword);
    });
    cy.get(fixData.authorizationButton).click()
    cy.LoginErrorMessage()
  })



  it('loginGeorgianChar', () => {
    cy.getRandomEmail().then((email) => {
      const upperEmail = email.toUpperCase();
      cy.get(fixData.emailField).type(fixData.unknownSymbolsLogin + upperEmail);
    });
    cy.getRandomPassword().then((password) => {
      cy.get(fixData.passwordField).type(password);
    });
    cy.get(fixData.authorizationButton).click()
    cy.get(fixData.unSuccessfulLoginAssertion).should('be.visible');
  })



  it('loginSqlInjection', () => {
    cy.get(fixData.emailField).type(fixData.correctUserEmail)
    cy.get(fixData.passwordField).type(fixData.sqlInjectionPassword)
    cy.get(fixData.authorizationButton).click()
    cy.LoginErrorMessage()
  })


  it('loginWhiteSpace', () => {
    cy.get(fixData.emailField).type(' ' + fixData.correctUserEmail + ' ')
    cy.get(fixData.passwordField).type(fixData.correctUserPassword)
    cy.get(fixData.authorizationButton).click()
    cy.get(fixData.successfulLoginAssertion).should('have.text', fixData.myProfileLogin);
  })
})

//qa 