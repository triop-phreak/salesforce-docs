---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f6bd9e15265ecb3e8cc857654f47aa65044a1b2bf4fa98f4479f7ca610e5a473
title: TestSuiteMembership
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-testsuitemembership.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-testsuitemembership.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 978046a7b925539b0a6a0efdde0aef8543780936981196e5a7a993da542c6c3a
products:
  - Salesforce Platform
---
# TestSuiteMembership

Associates an Apex class with an ApexTestSuite.

## Version

Introduced in API version 36.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- In API version 49.0 and later, users must have the View Setup and Configuration permission to access this object.

## Fields

### ApexClassId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The Apex class whose tests are to be executed.

This is a relationship field.
- **Relationship name:** ApexClass
- **Relationship type:** masterdetail
- **Refers to:** [ApexClass](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apexclass.html)

### ApexTestSuiteId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The test suite to which the Apex class is assigned.

This is a relationship field.
- **Relationship name:** ApexTestSuite
- **Relationship type:** masterdetail
- **Refers to:** [ApexTestSuite](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apextestsuite.html)

## Usage

Insert a TestSuiteMembership object using an API call to associate an Apex class with an ApexTestSuite object. (ApexTestSuite and TestSuiteMembership aren’t editable through Apex DML.) To remove the class from the test suite, delete the TestSuiteMembership object. If you delete an Apex test class or test suite, all TestSuiteMembership objects that contain that class or suite are deleted.

The following SOQL query returns the membership object that relates this Apex class to this test suite.

```
SELECT Id FROM TestSuiteMembership WHERE ApexClassId = '01pD0000000Fhy9IAC'
    AND ApexTestSuiteId = '05FD00000004CDBMA2'
```

