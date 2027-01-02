---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c51b3777832e7c9ba562e4c13d05cc473f708af3a1e85e08cb3a65219c45445
title: ProdtAttrScope
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-prodtattrscope.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-prodtattrscope.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bd6526241ebbc146a3c120c9e9e7a2895949d477c3445e81d64d924ec3e32034
products:
  - Financial Services
---

# ProdtAttrScope

Represents the scope definition for a product attribute so that it can be used during claims processing. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ApplicableActions

- **Type**: multipicklist
- **Properties**: Create, Filter, Nillable, Restricted picklist, Update
- **Description**: Specifies the action type that initiates the attribute processing.
- **Possible values**:

  - `Calculate Adjustment`
  - `Payment Attempted`
  - `Reserve Adjustment`

### Category

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the processing category of the associated attribute.
- **Possible values**:

  - `Coinsurance`
  - `Copay`
  - `Deductible`
  - `Limit—Currency`
  - `Limit—Unit Count`
  - `Out-of-Pocket Max`

### DurationType

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the duration type over which the attribute consumption is actively monitored during claims processing.
- **Default value**: `Policy Term`
- **Possible values**:

  - `Calendar Year`
  - `CustomOverride` —Available in API version 66.0 and later.
  - `Lifetime`
  - `Policy Term`
  - `Rolling Time Period`

### DurationUnit

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the unit of measure for the duration value.
- **Default value**: `Days`
- **Possible values**:

  - `Days`
  - `Months`
  - `Weeks`
  - `Years`

### DurationValue

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The duration when the duration type is set to Rolling Time Period.

### ItemType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the item type for the attribute processing.
- **Possible values**:

  - `Any`
  - `Injury`
  - `Property`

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
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: Name of the product attribute scope record.

### OverrideDate

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The calendar day of the month when the yearly override or limit refresh becomes effective.

  Available in API version 66.0 and later.

### OverrideMonth

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The calendar month when the yearly override or limit refresh becomes effective.

  Available in API version 66.0 and later.

### Scope

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the scope for tracking the associated attribute.
- **Possible values**:

  - `Claim`
  - `Claim Coverage`
  - `Policy`
  - `Policy Coverage`

### UsageType

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the usage of the associated attribute.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ProdtAttrScopeHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [ProdtAttrScopeShare](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
