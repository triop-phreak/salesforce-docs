---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0533a5eb4e8a92e42228fb3b61d20888b625357c4ac7d66d058ec778b57e1e06
title: PersonAcademicCredential
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/mortarcaps-fields/sforce-api-objects-mortarcaps-personacademiccredential.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-mortarcaps-personacademiccredential.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a6b72114b7463ab525bd11ea46e0584dbbd08bbe7dbc8776fc32eba5aeb84818
products:
  - Education
---

# PersonAcademicCredential

Represents an Academic Credential that a person has earned. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

These fields are available only if MortarCAPS Compliance and Configuration is turned on.

## Fields

### CredentialCode

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The institution-defined code that identifies the academic credential.

