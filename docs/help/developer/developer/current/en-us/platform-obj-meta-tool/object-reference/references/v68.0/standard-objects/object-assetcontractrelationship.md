---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a74c26a37bbc26ec6002804d27f23d6fd6b10c8fcb5bfef3f6a229740dc814b4
title: AssetContractRelationship
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-assetcontractrelationship.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-assetcontractrelationship.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f5f0bf49d8cb862efef69e15b1f2d19cc7f2c9139ce56b1c549a3146fbffc6fc
products:
  - Salesforce Platform
---
# AssetContractRelationship

Represents a relationship between an asset and a contract.

## Version

Introduced in API version 60.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- This object is available in Enterprise, Unlimited, and Developer Editions of Revenue Cloud.

## Fields

### AssetId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the asset related to the contract.

This field is a relationship field.
- **Relationship name:** Asset
- **Relationship type:** masterdetail
- **Refers to:** [Asset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asset.html)

### ContractId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the contract related to the asset.

This field is a relationship field.
- **Relationship name:** Contract
- **Relationship type:** relationship
- **Refers to:** [Contract](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contract.html)

### EndDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The end date and time of the relationship between contract and asset.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The auto-generated number assigned to AssetContractRelationship. (Read Only)

### StartDate

- **Type:** datetime
- **Properties:** Create, Filter, Sort, Update
- **Description:** The start date and time of the relationship between contract and asset.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [AssetContractRelationshipFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [AssetContractRelationshipHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

