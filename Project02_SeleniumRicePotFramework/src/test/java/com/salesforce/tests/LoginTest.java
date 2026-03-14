package com.salesforce.tests;

import com.salesforce.base.BaseTest;
import com.salesforce.pages.LoginPage;
import io.qameta.allure.Description;
import io.qameta.allure.Severity;
import io.qameta.allure.SeverityLevel;
import org.testng.Assert;
import org.testng.annotations.Test;

public class LoginTest extends BaseTest {

    @Test(priority = 1)
    @Severity(SeverityLevel.BLOCKER)
    @Description("Verify Salesforce login with valid credentials.")
    public void testValidLogin() {
        try {
            LoginPage loginPage = new LoginPage(driver);
            loginPage.login("valid.user@salesforce.com", "validPassword123");
            Assert.assertTrue(driver.getCurrentUrl().contains("salesforce.com"), "Login navigation failed.");
        } catch (Exception e) {
            Assert.fail("Valid login test failed: " + e.getMessage());
        }
    }

    @Test(priority = 2)
    @Severity(SeverityLevel.CRITICAL)
    @Description("Verify Salesforce login with invalid credentials.")
    public void testInvalidLogin() {
        try {
            LoginPage loginPage = new LoginPage(driver);
            loginPage.login("invalid.user@test.com", "wrongPassword");
            
            String actualError = loginPage.getErrorMessage();
            String expectedError = "Please check your username and password.";
            
            Assert.assertTrue(actualError.contains(expectedError), 
                "Error message mismatch! Expected part of: " + expectedError + " but got: " + actualError);
        } catch (Exception e) {
            Assert.fail("Invalid login test failed: " + e.getMessage());
        }
    }
}
