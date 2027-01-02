---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f79e87c91ca032c6fa7e23d492717540ebcb8d5fd5c9c71bf6948be598cb25bd
title: EventMgmtFairMarketValue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-eventmgmtfairmarketvalue.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-eventmgmtfairmarketvalue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e0019529a3fe874ca3fce98e74afeab274ce85715c0acef9a5eb07093735c03f
products:
  - Life Sciences
---

# EventMgmtFairMarketValue

Each row represents a standard pricing for event related services based on parameters such as specialization, tier, specialty, and geography.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### EventMgmtSvcSpclznId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The service specialization whose fair market value is defined.

  This field is a relationship field.

- **Relationship Name**: EventMgmtSvcSpclzn
- **Refers To**: `EventMgmtServiceSpecialization`

### Region

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The geographic area where the specialized service's fair market value applies.

### RegionType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The classification of the geographical area where a specialized service's fair market value applies.
- **Possible values**:

  - `Global`
  - `Country`
  - `Zone`
  - `State`
  - `District`

### SpecializationTierTypeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The tier that the specialized service belongs to.

  This field is a relationship field.

- **Relationship Name**: SpecializationTierType
- **Refers To**: `SpecializationTierType`
