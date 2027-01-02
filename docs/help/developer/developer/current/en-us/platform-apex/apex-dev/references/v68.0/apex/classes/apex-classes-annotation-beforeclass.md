---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa64ab22227e45f95109012bd22f1e93a5102fce284b1be9697c8f8593d2417c
title: BeforeClass Annotation (Developer Preview)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/classes/apex-classes-annotation-beforeclass.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-beforeclass.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 26b8b36512c92c9658e12e514c99a0d3730e3d9628382f741a4019edd25c0d13
products:
  - Salesforce Platform
---

# BeforeClass Annotation (Developer Preview)

Use the `BeforeClass` annotation to set up test data shared across methods within an integration test class.

**note:** The Apex Integration Tests feature is available as a developer preview in scratch orgs in Summer ’26 (API version 67.0) and later. The feature isn’t generally available unless or until Salesforce announces its general availability in documentation or in press releases or public statements. All commands, parameters, and other features are subject to change or deprecation at any time, with or without notice. Don’t implement functionality developed with these commands or tools in your production package.

The annotation is applied to a static method that runs once before the integration test methods in a class. Use this annotation to create data shared by the test methods. If the method completes successfully, the platform commits its transaction automatically. Don’t call `Test.commitTestOnly()` from a `@BeforeClass` method. If the method fails, the integration test methods fail.

**See Also**

- [Apex Integration Tests (Developer Preview)](https://developer.salesforce.com/docs/platform/apex-dev/references/testing/apex-testing-integration-testing.md)
