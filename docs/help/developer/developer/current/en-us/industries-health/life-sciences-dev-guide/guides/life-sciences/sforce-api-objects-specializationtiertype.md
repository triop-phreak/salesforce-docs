---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a0ab4e3210df6ea09035d11d5dc46143c9d729f7797b6ca28a4c14f2f50f795e
title: SpecializationTierType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-specializationtiertype.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-specializationtiertype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c4ad63d2d0631c270cbdfda4e8f9d3504b8568691aa225e1b3c62f27fd743065
products:
  - Life Sciences
---

# SpecializationTierType

Represents the standardized tier structure for a service specialization, used to classify experts and define the fair market value for their specialized service. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### IsActive

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the tier is active.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the tier of the specialized service.
- **Possible values**:

  - `Gold`
  - `Platinum`
  - `Silver`
