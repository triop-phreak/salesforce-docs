---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ee532bc6d6512d5f1a36f40d84c43af28ffb9c2174d3b23555bdf641b45138a6
title: AcademicCredential
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/mortarcaps-fields/sforce-api-objects-mortarcaps-academiccredential.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-mortarcaps-academiccredential.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c05b46b5468a707ce3cf918bba13ac7dee95349d4a840a0604f969639f0596fd
products:
  - Education
---

# AcademicCredential

A credential which can be earned by learners. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

These fields are available only if MortarCAPS Compliance and Configuration is turned on.

## Fields

### CredentialCode

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The institution-defined code that identifies the academic credential.

