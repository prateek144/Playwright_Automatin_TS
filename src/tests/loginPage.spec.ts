import {test} from "@playwright/test"

import LoginPage from "../pages/LoginPage"

test('test' , async ({ page }) =>{

    const loginPage = new LoginPage(page);

    await loginPage.navigateToLoginPage();
    await loginPage.fillUsername("honeypassi14.e207119f29b5@agentforce.com")
    await loginPage.fillPassword('P@ssi144')

    const homePage =await loginPage.clickLoginbutton();

    // await homePage.expectServiceTitleToBeVisible();
})