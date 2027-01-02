---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2b34549ca09d17fb36b3698f30b972be061dd50187c416511cff886d034c8632
title: ApexTestSuite
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-apextestsuite.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-apextestsuite.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc4c435a1b9ce2e6c950b7f8750adba2074339742956f09bf42c296229c75317
products:
  - Salesforce Platform
---
# ApexTestSuite

Represents a suite of Apex classes to include in a test run. A TestSuiteMembership object associates each class with the suite.

## Version

Introduced in API version 36.0.

Available in the `ens` namespace in Tooling API version 36.0 and later. Also, available in the `mns` namespace in Tooling API version 38.0 and later.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Fields

### ApexClassIds

- **Type:** ID
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort

### TestSuiteName

- **Type:** string
- **Required:** No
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

