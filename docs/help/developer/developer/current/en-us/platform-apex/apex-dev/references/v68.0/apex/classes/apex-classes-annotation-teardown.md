---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f767130c0285a8b14a968ddae522c4c95b0f5b8b0cf3e90c069c72a23f8f379e
title: TearDown Annotation (Developer Preview)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/classes/apex-classes-annotation-teardown.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-teardown.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8aa256c80607e07e0818db5b62cc026156750658929c637d952a1cb94dabb74a
products:
  - Salesforce Platform
---

# TearDown Annotation (Developer Preview)

Use the `TearDown` annotation to mark a cleanup method that runs after the test completes, regardless of pass or fail.

**note:** The Apex Integration Tests feature is available as a developer preview in scratch orgs in Summer ’26 (API version 67.0). The feature isn’t generally available unless or until Salesforce announces its general availability in documentation or in press releases or public statements. All commands, parameters, and other features are subject to change or deprecation at any time, with or without notice. Don't implement functionality developed with these commands or tools in your production package.

The annotation is applied to a static method that runs after the integration test completes, regardless of whether the test passed, failed, or threw an exception. Use this annotation to clean up committed test data. The teardown transaction auto-commits at the end of the execution.

**See Also**

- [Apex Integration Tests (Developer Preview)](https://developer.salesforce.com/docs/platform/apex-dev/references/testing/apex-testing-integration-testing.md)
