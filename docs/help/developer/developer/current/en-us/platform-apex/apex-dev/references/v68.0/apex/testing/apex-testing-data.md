---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 884153303c0ebf1bf88594e7969744e3a35c7e418ff84ac166349b4d5f720206
title: Understanding Test Data
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/testing/apex-testing-data.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-testing-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a0bbbd0325205e2bc61e27070902b70ffcc6d327a128f6b30fef5214b6a191cf
products:
  - Salesforce Platform
---

# Understanding Test Data

Apex test data is transient and isn’t committed to the database.

This means that after a test method finishes execution, the data inserted by the test doesn’t persist in the database. As a result, there is no need to delete any test data at the conclusion of a test. Likewise, all the changes to existing records, such as updates or deletions, don’t persist. This transient behavior of test data makes the management of data easier as you don’t have to perform any test data cleanup. At the same time, if your tests access organization data, this prevents accidental deletions or modifications to existing records.

By default, existing organization data isn’t visible to test methods, with the exception of certain setup objects. You should create test data for your test methods whenever possible. However, test code saved against Salesforce API version 23.0 or earlier has access to all data in the organization. Data visibility for tests is covered in more detail in the next section.

- **[Isolation of Test Data from Organization Data in Unit Tests](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-testing-data-access.md)**


    By default, Apex test methods (API version 24.0 and later) can’t access pre-existing org data such as standard objects, custom objects, and custom settings data. They can only access data that they create. However, objects that are used to manage your organization or metadata objects can still be accessed in your tests.

- **[Using the isTest(SeeAllData=True) Annotation](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-testing-seealldata-using.md)**


    Annotate your test class or test method with `IsTest(SeeAllData=true)` to open up data access to records in your organization. The IsTest(SeeAllData=true) annotation applies to data queries but doesn't apply to record creation or changes, including deletions. New and changed records are still rolled back in Apex tests even when using the annotation.

- **[Loading Test Data](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-testing-load-data.md)**


    Using the `Test.loadData` method, you can populate data in your test methods without having to write many lines of code.

- **[Common Test Utility Classes for Test Data Creation](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-testing-utility-classes.md)**


    Common test utility classes are public test classes that contain reusable code for test data creation.

- **[Using Test Setup Methods](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-testing-testsetup-using.md)**


    Use test setup methods (methods that are annotated with `@TestSetup`) to create test records once and then access them in every test method in the test class. Test setup methods can be time-saving when you need to create reference or prerequisite data for all test methods, or a common set of records that all test methods operate on.
