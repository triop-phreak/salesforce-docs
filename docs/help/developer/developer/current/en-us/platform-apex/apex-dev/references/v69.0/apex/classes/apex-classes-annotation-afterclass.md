---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d8fb0e2c0c8dcadb0524e7e4187ed15aa99e9b64bde1d41863b9d389d9f57491
title: AfterClass Annotation (Developer Preview)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/classes/apex-classes-annotation-afterclass.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-afterclass.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6b5cdd3cbeebba2eaa9d544ed9156eed4e3f6b58988e02e0544df70a60615a6
products:
  - Salesforce Platform
---

# AfterClass Annotation (Developer Preview)

Use the `AfterClass` annotation to clean up test data shared across methods within an integration test class.

**note:** The Apex Integration Tests feature is available as a developer preview in scratch orgs starting in Summer ’26 (API version 67.0). The feature isn’t generally available unless or until Salesforce announces its general availability in documentation or in press releases or public statements. All commands, parameters, and other features are subject to change or deprecation at any time, with or without notice. Don’t implement functionality developed with these commands or tools in your production package.

The annotation is applied to a static method that runs one time after all the integration test methods in a class complete. Use this annotation to clean up data shared by the test methods, such as data created in the `@BeforeClass` method. If the `@AfterClass` method completes successfully, the platform commits its transaction automatically; there’s no need to call `IntegrationTest.commitTestOnly()` from the method. If an `@AfterClass` method fails following a successful test method execution, the system logs the `@AfterClass` error independently. The test method itself retains its passing status.

For more usage information, see [Apex Integration Tests (Developer Preview)](https://developer.salesforce.com/docs/platform/apex-dev/references/testing/apex-testing-integration-testing.md).
