---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e60bba8ef92cd0c67b83a906afd0b583de1fa86b5fd96a6ddfa8672df244a860
title: TestSetup Annotation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/classes/apex-classes-annotation-testsetup.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-testsetup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7e78485a5e06497d0f5da7b5517ba15fa9100d3dad4a855db7e9d831f276dd14
products:
  - Salesforce Platform
---

# TestSetup Annotation

Methods defined with the `@TestSetup` annotation are used for creating common test records that are available for all test methods in the class.

## Syntax

Test setup methods are defined in a test class, take no arguments, and return no value. The following is the syntax of a test setup method, where _methodName_ is a placeholder value:



```apex
@TestSetup static void methodName() {

}
```

If a test class contains a test setup method, the testing framework executes the test setup method first, before any test method in the class. Records that are created in a test setup method are available to all test methods in the test class and are rolled back at the end of test class execution. If a test method changes those records, such as record field updates or record deletions, those changes are rolled back after each test method finishes execution. The next executing test method gets access to the original unmodified state of those records.

**note:** You can have only one test setup method per test class.

Test setup methods are supported only with the default data isolation mode for a test class. If the test class or a test method has access to organization data by using the `@IsTest(SeeAllData=true)` annotation, test setup methods aren’t supported in this class. Because data isolation for tests is available for API versions 24.0 and later, test setup methods are also available for those versions only.

For more information, see [Using Test Setup Methods](https://developer.salesforce.com/docs/platform/apex-dev/references/testing/apex-testing-testsetup-using.md).
