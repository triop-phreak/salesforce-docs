---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8ac99e5add5fe71a8fe3d8db9a984cd2d48b98edcac5f5e6304fa27826ab7c24
title: CareProgramAssistance
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/life-sciences/sforce-api-objects-careprogramassistance.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-careprogramassistance.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3bdd299708362970216d7da88e34158c5e893a3ec04620af4fd1a6c76fe83c0c
products:
  - Life Sciences
---

# CareProgramAssistance

Represents a junction between Care Program and Program objects. This object is available in API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CareProgramId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The care program associated with the care program assistance.

  This field is a relationship field.

- **Relationship Name**: CareProgram
- **Relationship Type**: Master-detail
- **Refers To**: CareProgram (the master object)

### CareProgramProductId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The care program product associated with the care program assistance.

  This field is a relationship field.

- **Relationship Name**: CareProgramProduct
- **Refers To**: CareProgramProduct

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the care program assistance.

### ProgramId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The program associated with the care program assistance.

  This field is a relationship field.

- **Relationship Name**: Program
- **Refers To**: Program

