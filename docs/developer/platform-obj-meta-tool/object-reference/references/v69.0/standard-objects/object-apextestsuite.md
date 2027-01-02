---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dc8b59d1f964a5274403ba6aa0263da7e45b1a7e3950226903a98afb8f79fd21
title: ApexTestSuite
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-apextestsuite.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apextestsuite.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f36a9c6d26070a7dcd2614d1162b3a2a989bb7b4f71f21875de9ee5d3721703
products:
  - Salesforce Platform
---

# ApexTestSuite

Represents a suite of Apex classes to include in a test run. A TestSuiteMembership object associates each class with the suite.

## Version

Introduced in API version 36.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- In API version 49.0 and later, users must have the View Setup and Configuration permission to access this object.

## Fields

### TestSuiteName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The name of the Apex test suite. This label appears in the user interface.

This value is case-sensitive and must be unique.

## Usage

Insert a TestSuiteMembership object using an API call to associate an Apex class with an ApexTestSuite object. (ApexTestSuite and TestSuiteMembership aren’t editable through Apex DML.) To remove the class from the test suite, delete the TestSuiteMembership object. If you delete an Apex test class or test suite, all TestSuiteMembership objects that contain that class or suite are deleted.

The following SOQL query returns the membership object that relates this Apex class to this test suite.

```
SELECT Id FROM TestSuiteMembership WHERE ApexClassId = '01pD0000000Fhy9IAC'
    AND ApexTestSuiteId = '05FD00000004CDBMA2'
```

