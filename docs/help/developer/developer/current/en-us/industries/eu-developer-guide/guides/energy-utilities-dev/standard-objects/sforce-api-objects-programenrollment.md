---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6fb4aa5325077e211839dd0c3066da5afb9764a101f8a6ac8a741a4733c35ccf
title: ProgramEnrollment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/standard-objects/sforce-api-objects-programenrollment.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-programenrollment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ac2f19bfcfa2590787a7b8518c936954b1c43417adcc862fc22a7f5fc9aa2ab
products:
  - Energy and Utilities
---

# ProgramEnrollment

This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

The following fields are available only with the E&U Cloud Program Access permission set.

## Fields

### EnrolleeRole

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the role of the account enrolling for the program.
- **Default value**: `Contractor`
- **Possible values**:

  - `Consumer`
  - `Contractor`
  - `Developer`

### IndividualApplicationId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The Individual Application object associated with the program enrollment.
- **Relationship Name**: IndividualApplication
- **Relationship Type**: Lookup
- **Refers To**: IndividualApplication
