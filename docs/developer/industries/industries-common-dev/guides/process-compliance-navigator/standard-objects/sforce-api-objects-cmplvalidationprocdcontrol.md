---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0782f6132efb5cf38ef074566478746f506035b29ad942f4415f545875a1f3ae
title: CmplValidationProcdControl
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/standard-objects/sforce-api-objects-cmplvalidationprocdcontrol.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-cmplvalidationprocdcontrol.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 47b7b915b4fc25ca32de5397127c957a4d245fe5a563190939b1f7824809b394
products:
  - Industry Solutions
---

# CmplValidationProcdControl

Represents a junction between a Validation Procedure Version and a Compliance Control. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### CmplValidationProcdVerId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The ID of the validation procedure version that the compliance validation procedure control belongs to.

  This field is a relationship field.

- **Relationship Name**: CmplValidationProcdVer
- **Relationship Type**: Master-detail
- **Refers To**: CmplValidationProcdVer (the master object)

### ComplianceControlVersionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The ID of the compliance control version that the compliance validation procedure control belongs to.

  This field is a relationship field.

- **Relationship Name**: ComplianceControlVersion
- **Refers To**: ComplianceControlVersion

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the validation procedure control.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [CmplValidationProcdControlChangeEvent](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.




