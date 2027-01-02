---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cd14635e37921bcd49b705722ad01e673ddf136c9cc4645f4437bc2e4e5a6495
title: CaseProgram
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/program-management/standard-objects/sforce-api-objects-caseprogram.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-caseprogram.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7424b353e2f68fc4e0a40b914493e02985d41ae54e9d54f88c298286f993f0a5
products:
  - Public Sector
---

# CaseProgram

Represents the junction between Case and Program objects. This object is available in API version 57.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CaseId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The identifer of the case that’s associated with the program.

  This field is a relationship field.

- **Relationship Name**: Case
- **Relationship Type**: Master-Detail
- **Refers To**: Case

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The date when the record was last viewed.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the case program.

### ProgramId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The identifier of the program that’s associated with the case.

  This field is a relationship field.

- **Relationship Name**: Program
- **Relationship Type**: Lookup
- **Refers To**: Program
