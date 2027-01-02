---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 97fcbb97ba3e90d2d1bb23201d9277e66dbb108e940e31a06753e11ac056022b
title: CondIntrctnHlthRskAdjFctr
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-condintrctnhlthrskadjfctr.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-condintrctnhlthrskadjfctr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2474316ed267861ef3e0885e438d751f67685c279abde5cae4414af2cf107e45
products:
  - Health
---

# CondIntrctnHlthRskAdjFctr

Stores the risk adjustment factor for patients and members based on the set of interacting conditions they are diagnosed with and the status of their benefits eligibility. This object is available in API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CmnyFullBnftDualDisabled

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Specifies the risk adjustment factor for a patient who lives at home, has full benefits from both Medicare and Medicaid, and is enrolled in Medicare because of a disability.

### CmnyPartialBenefitDualAged

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Specifies the risk adjustment factor for a patient who lives at home, has partial benefits from both Medicare and Medicaid, and is enrolled in Medicare because of their age.

### CmnyPartialBnftDualDsbl

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Specifies the risk adjustment factor for a patient who lives at home, has partial benefits from both Medicare and Medicaid, and is enrolled in Medicare because of a disability.

### Community

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Specifies the risk adjustment factor for a patient who lives at home.

### CommunityFullBnftDualAged

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Specifies the risk adjustment factor for a patient who lives at home, has full benefits from both Medicare and Medicaid, and is enrolled in Medicare because of their age.

### CommunityNonDualAged

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Specifies the risk adjustment factor for a patient who lives at home, is covered only by Medicare, and is enrolled in Medicare because of their age.

### CommunityNonDualDisabled

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Specifies the risk adjustment factor for a patient who lives at home, is covered only by Medicare, and is enrolled in Medicare because of a disability.

### ConditionCodeList

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the first set of condition codes for the condition interactions that the risk adjustment factors are defined for.

### Institutional

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Specifies the risk adjustment factor for a patient who lives at a healthcare facility.

### InteractingCondCodeList

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the codes of the interacting conditions for the condition interactions that the risk adjustment factors are defined for.

### IsActive

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the specified condition interactions and risk adjustment factor combinations are currently active.
- **Default value**: `false`

### IsDisabled

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the interaction is with a condition or a disability.
- **Default value**: `false`

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The date and time when the record was last referenced.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The date and time when the record was last viewed.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The system-generated name of the record.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The owner of the record in the system.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Relationship Type**: Lookup
- **Refers To**: Group, User

### PublishedYear

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The year when the risk adjust factors were published.

