---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 136e9d0e3502335729b4598c6eccd5240bdd0e310c3c090cc705070196f22063
title: IntegrationTest Annotation (Developer Preview)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/classes/apex-classes-annotation-integrationtest.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-integrationtest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2356f47c08efeb1b8ffdc7b05550ac9b9d0ff09645552d1b52c8dbc278b2e721
products:
  - Salesforce Platform
---

# IntegrationTest Annotation (Developer Preview)

Use the `IntegrationTest` annotation to mark both classes and methods that are used in integration testing.

**note:** The Apex Integration Tests feature is available as a developer preview in scratch orgs in Summer ’26 (API version 67.0). The feature isn’t generally available unless or until Salesforce announces its general availability in documentation or in press releases or public statements. All commands, parameters, and other features are subject to change or deprecation at any time, with or without notice. Don't implement functionality developed with these commands or tools in your production package.

A class annotated with @IntegrationTest can only contain integration test methods and @TearDown methods. You can't mix @IntegrationTest and @IsTest annotations on the same class.

Integration test methods cannot be called from non-test contexts or from @IsTest test methods. However, integration tests can call methods in @IsTest utility classes, for example, shared test data factories.

**See Also**

- [Apex Integration Tests (Developer Preview)](https://developer.salesforce.com/docs/platform/apex-dev/references/testing/apex-testing-integration-testing.md)
