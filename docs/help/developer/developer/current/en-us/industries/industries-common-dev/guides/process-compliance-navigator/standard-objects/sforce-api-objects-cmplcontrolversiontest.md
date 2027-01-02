---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e668c50b92fe9e98f7e55dfee2dc0c6db73c157ed861b7ad3bf86f0c35bebf9c
title: CmplControlVersionTest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/standard-objects/sforce-api-objects-cmplcontrolversiontest.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-cmplcontrolversiontest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 383fe54adc41108b7d70339c640309087c89c08bc27b54deeed9dca26eabab99
products:
  - Industry Solutions
---

# CmplControlVersionTest

Represents the association between a Compliance Control Version and Compliance Control Test. This object is available in API version 66.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### ComplianceControlVersionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The ID of the associated compliance control version.

  This field is a relationship field.

- **Relationship Name**: ComplianceControlVersion
- **Relationship Type**: Master-detail
- **Refers To**: ComplianceControlVersion (the master object)

### ComplianceTestId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The ID of the associated compliance test.

  This field is a relationship field.

- **Relationship Name**: ComplianceTest
- **Refers To**: ComplianceTest

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the compliance control version test.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [CmplControlVersionTestChangeEvent](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.


- [CmplControlVersionTestHistory](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.


