---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5aa3ef542a32e1131493bfec67592a698033b3c2b44794f523d88c0d1a1b2f41
title: Testing Apex
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/testing/apex-testing.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-testing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9964822bff0712b625823e8c0c8015c2bf359ad943f869c99dfc4bb1c9c01244
products:
  - Salesforce Platform
---

# Testing Apex

Apex provides a testing framework that allows you to write unit tests, run your tests, check test results, and have code coverage results.

Let's talk about unit tests, data visibility for tests, and the tools that are available on the Lightning platform for testing Apex. We'll also describe testing best practices and a testing example.

**note:** To protect the privacy of your data, make sure that test error messages and exception details don’t contain any personal data. The Apex exception handler and testing framework can’t determine if sensitive data is contained in user-defined messages and details. To include personal data in custom Apex exceptions, we recommend that you create an Exception subclass with new properties that hold the personal data. Then, don’t include subclass property information in the exception's message string.

- **[Understanding Testing in Apex](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-testing-intro.md)**

- **[What to Test in Apex](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-testing-what.md)**

- **[What Are Apex Unit Tests?](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-testing-unit-tests.md)**

- **[Understanding Test Data](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-testing-data.md)**


    Apex test data is transient and isn’t committed to the database.

- **[Run Unit Test Methods](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-testing-unit-tests-running.md)**


    To verify the functionality of your Apex code, execute unit tests. You can run Apex test methods in the Developer Console, in Setup, in the Salesforce extensions for Visual Studio Code, or using the API.

- **[Testing Best Practices](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-testing-best-practices.md)**

- **[Testing Example](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-testing-example.md)**

- **[Testing and Code Coverage](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-code-coverage-intro.md)**


    The Apex testing framework generates code coverage numbers for your Apex classes and triggers every time you run one or more tests. Code coverage indicates how many executable lines of code in your classes and triggers have been exercised by test methods. Write test methods to test your triggers and classes, and then run those tests to generate code coverage information.

- **[Code Coverage Best Practices](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-code-coverage-best-pract.md)**


    Consider the following code coverage tips and best practices.

- **[Build a Mocking Framework with the Stub API](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-testing-stub-api.md)**


    Apex provides a stub API for implementing a mocking framework. A mocking framework has many benefits. It can streamline and improve testing and help you create faster, more reliable tests. You can use it to test classes in isolation, which is important for unit testing. Building your mocking framework with the stub API can also be beneficial because stub objects are generated at runtime. Because these objects are generated dynamically, you don’t have to package and deploy test classes. You can build your own mocking framework, or you can use one built by someone else.

- **[Apex Integration Tests (Developer Preview)](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-testing-integration-testing.md)**


    Use Apex integration tests to write end-to-end tests that exercise real interactions between your Salesforce org and external services, including Agentforce and Data 360, as well as HTTP endpoints. Unlike standard Apex unit tests, integration tests relax callout restrictions and transaction rollback semantics, so your tests can make real service calls, commit data mid-transaction, and make assertions on expected outcomes. As a developer preview feature, integration tests are available only in scratch orgs. You can’t run them in production orgs or during metadata deployments.
