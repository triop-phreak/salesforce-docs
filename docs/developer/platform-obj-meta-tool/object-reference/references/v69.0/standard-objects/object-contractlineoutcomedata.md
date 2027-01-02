---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b634f831df22f9f32781b26a326d9ec055ef80f728aa260a955ab110cf8df4b
title: ContractLineOutcomeData
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-contractlineoutcomedata.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contractlineoutcomedata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c06073daaa61f69660ba0104b2610a33c527f638f49f11738d24e4204e7c06a3
products:
  - Salesforce Platform
---

# ContractLineOutcomeData

Represents the contract line outcome’s captured data. It stores the data that was captured between the contract line outcome’s start date and end date.

## Version

Introduced in API version 58.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- - Field Service must be enabled.
- Entitlements must be enabled.

## Fields

### CalculatedValue

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The value calculated based on the contract line outcome’s calculation method and the captured data.

### CaptureDate

- **Type:** datetime
- **Properties:** Create, Filter, Sort, Update
- **Description:** The date and time when the data was captured.

### ContractLineOutcomeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The contract line outcome associated with the contract line outcome data record.

This field is a relationship field.
- **Relationship name:** ContractLineOutcome
- **Relationship type:** masterdetail
- **Refers to:** [ContractLineOutcome](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contractlineoutcome.html)

### KeyPerformanceIndicator

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The key performance indicators (fields or asset attributes) that define the contract line outcome’s compliance status.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the contract line outcome data record.

### Value

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The actual value of the key performance indicator.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ContractLineOutcomeDataChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [ContractLineOutcomeDataFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [ContractLineOutcomeDataHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [ContractLineOutcomeDataOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [ContractLineOutcomeDataShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

