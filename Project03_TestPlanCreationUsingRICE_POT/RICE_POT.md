# Test Plan Creation for website url https://sauce-demo.myshopify.com/


## 🤖 The RICE-POT Prompt Framework
This project was generated using a highly specific prompt structure known as **RICE-POT**. This framework ensures that AI generated code meets specific enterprise standards by providing full context and constraints.

### **RICE-POT Breakdown**

| Letter | Component | Description |
| :--- | :--- | :--- |
| **R** | **Role** | Defines the persona the AI should adopt (e.g., Expert QA Automation Engineer). |
| **I** | **Instructions** | Specific, step-by-step commands and constraints (e.g., Mandatory rules, "Don't" lists). |
| **C** | **Context** | Background information to help the AI understand the *why* and *where* (e.g., Salesforce Login Page description). |
| **E** | **Example** | Providing a code snippet or format to guide the style (e.g., PageFactory example). |
| **P** | **Parameters** | Constraints on quality, accuracy, and style (e.g., Production-level code, zero bad practices). |
| **O** | **Output** | Defines exactly what artifacts to produce (e.g., Only code, no comments). |
| **T** | **Tone** | The style of communication (e.g., Technical, precise, code-only). |

---

## 📝 The Exact Prompt Used
Below is the actual prompt used to generate this framework. You can use this as a template for your own projects.

```text
Role : you are a QA Automation tester with 15 plus years of experience. You have a very good understanding of Test Planning ,Test strategy and Test Execution.You worked and handled more than 15 QA E2E projects.

I - Instructions

Generate a Test Plan for the website https://sauce-demo.myshopify.com/  following the standard of enterprise level standards.


[Critical] - Ensure the test plan covers all features and functionalities of the website.
[Critical] Follow industry-standard test automation practices (e.g., no hardcoded values).
[Mandatory] Analyse the application and prepare the Test Plan
[Mandatory] - It is important that you use only for the features of the application.Identify all possible scenarios for the user flow.
[Mandatory] - Please Generate the Test Plan in the form of Test Plan Document in PDF and Word format.Develop a detailed test script with test data and test steps.
[Output] -  Output only Test Plan Document in PDF and Word format.
[Don't] - Do not assume anything which is not there in the application.
[Don't] - Do not use any other tools or software.
[Generate] - Generate the Test Plan without grammatical mistakes in both PDF and Word Documents.
[Don't] - Do not use any other tools or software.

C — Context 
The website URL: https://sauce-demo.myshopify.com/
The website is a demo platform showcasing various features and functionalities of Shopify.



E — Example 
Use the following format for your test script:
Feature: User Login
Scenario: Valid Login
    Given I am on the login page
    When I enter valid credentials
    Then I should be redirected to the dashboard
Scenario: Invalid Login
    Given I am on the login page
    When I enter invalid credentials
    Then I should see an error message


P — PARAMETERS 
The test plan should cover all features and functionalities of the website.
The test script should be production-level, with no bad practices.
The test plan should be thorough and cover all possible user flows.
Use a test automation framework like Selenium for automation.

O — Output 
The output should be a comprehensive test plan document with the PDF and Word Document


T — Tone 
Technical, precisly, enterprise-grade

Please make the entire step by step process and ask me what you are doing and explain to me also what you are doing step by step. Make sure that you first plan everything and show me what exactly you are going to create. Then only you are going to create afterwards step by step.
```