---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b3e6d7d3d0120b210622dd46702ba6bccf234dc76fc41d169d16b056b1de04db
title: AssetAttribute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-assetattribute.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-assetattribute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 29623f47ecc251e00cdf9951a41302610d6d926c81031bdefa98e3889bc54feb
products:
  - Salesforce Platform
---

# AssetAttribute

Stores asset attributes to track and analyze asset conditions to improve their uptime.

## Version

Introduced in API version 53.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `update()`

## Special Access Rules
- Field Service must be enabled.

## Fields

### AssetId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the asset.

This field is a relationship field.
- **Relationship name:** Asset
- **Relationship type:** masterdetail
- **Refers to:** [Asset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asset.html)

### AttributeDefinitionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Introduced:** API version 55.0
- **Description:** The ID of the attribute definition for this asset attribute.

This field is a relationship field.
- **Relationship name:** AttributeDefinition
- **Relationship type:** relationship
- **Refers to:** [AttributeDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-attributedefinition.html)

### AttributeName

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The name given to the asset attribute in the UI by the user.

### AttributePicklistValueId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 57.0
- **Description:** The ID of the attribute picklist value if the attribute is a picklist type.

This field is a relationship field.
- **Relationship name:** AttributePicklistValue
- **Relationship type:** relationship
- **Refers to:** [AttributePicklistValue](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-attributepicklistvalue.html)

### AttributeValue

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Stores the value of an asset attribute, for example 5-TB storage .

### ExternalId

- **Type:** id
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** An auto-generated ID of the attribute record saved in an external system (for example an HBase database). This field is reserved and used for internal purpose.

## Usage

Add asset descriptors to the AssetAttribute object instead of creating multiple custom attributes on an asset. This helps scale to a high asset volume in the system.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [AssetAttributeChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 62.0.

