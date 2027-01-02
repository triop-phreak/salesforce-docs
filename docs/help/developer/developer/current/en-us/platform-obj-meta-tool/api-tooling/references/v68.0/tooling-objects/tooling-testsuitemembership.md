---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: de2fb88565704bded6857ad2d73536591ab0cb32db54a9f4dbc591f1efc2b171
title: TestSuiteMembership
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-testsuitemembership.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-testsuitemembership.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8fad58daf961f04e7c9f67ef5949ac58e515503624ba5663a366ab9f50a1fa2e
products:
  - Salesforce Platform
---
# TestSuiteMembership

Associates an Apex class with an ApexTestSuite.

## Version

Introduced in API version 36.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Fields

### ApexClassId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Sort
- **Description:** The Apex class whose tests are to be executed.

This is a relationship field.
- **Relationship name:** ApexClass
- **Relationship type:** masterdetail
- **Refers to:** [ApexClass](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-apexclass.html)

### ApexTestSuiteId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Sort
- **Description:** The test suite to which the Apex class is assigned.

This is a relationship field.
- **Relationship name:** ApexTestSuite
- **Relationship type:** masterdetail
- **Refers to:** [ApexTestSuite](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-apextestsuite.html)

## Usage

Insert a TestSuiteMembership object using an API call to associate an Apex class with an ApexTestSuite object. (ApexTestSuite and TestSuiteMembership aren’t editable through Apex DML.) To remove the class from the test suite, delete the TestSuiteMembership object. If you delete an Apex test class or test suite, all TestSuiteMembership objects that contain that class or suite are deleted.

The following SOQL query returns the membership object that relates this Apex class to this test suite.

```
SELECT Id FROM TestSuiteMembership WHERE ApexClassId = '01pD0000000Fhy9IAC'
    AND ApexTestSuiteId = '05FD00000004CDBMA2'
```

