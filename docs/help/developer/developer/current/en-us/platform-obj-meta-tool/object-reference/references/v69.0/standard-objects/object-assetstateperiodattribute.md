---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f9bcc6cb1f9e5d4985d527500b0c85c9e14bb12bb5865eba09b00dc61b40ce5f
title: AssetStatePeriodAttribute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-assetstateperiodattribute.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-assetstateperiodattribute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 173f18c931e1d215cf45aa78a9766c4316539bd7060772173f0489d1b30cca03
products:
  - Salesforce Platform
---

# AssetStatePeriodAttribute

Represents a virtual object that holds the key-value pair of the asset attribute in a specified asset state period. This object is a child object of AssetStatePeriod.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Version

Introduced in API version 60.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- This object is available in Enterprise, Unlimited, and Developer Editions of Revenue Cloud with the [Access Lifecycle-Managed Assets user permission](https://help.salesforce.com/s/articleView?id=ind.rev_cloud_asset_migration_permission.htm). This object is editable only through API and not the UI.

## Fields

### AssetStatePeriodId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The asset state period that's associated with the asset attribute.

This field is a relationship field.
- **Relationship name:** AssetStatePeriod
- **Relationship type:** masterdetail
- **Refers to:** [AssetStatePeriod](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-assetstateperiod.html)

### AttributeDefinitionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The attribute definition that's associated with the asset state period attribute.

This field is a relationship field.
- **Relationship name:** AttributeDefinition
- **Relationship type:** relationship
- **Refers to:** [AttributeDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-attributedefinition.html)

### AttributeName

- **Type:** string
- **Properties:** Filter, Group, idLookup, Nillable, Sort
- **Description:** The name of the asset attribute.

### AttributePicklistValueId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The value specified in the picklist type field that corresponds to the attribute in the AttributePicklistValue object.

This field is a relationship field.
- **Relationship name:** AttributePicklistValue
- **Relationship type:** relationship
- **Refers to:** [AttributePicklistValue](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-attributepicklistvalue.html)

### AttributeValue

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The value of the asset state period attribute. For example, a shirt can have the value of `blue`, which indicates the shirt's color, or it can have the value of `small`, which indicates the shirt's size.

You can use this field to filter records only if the DataType value in the related `AttributeDefinitionId` record is `Text`. If the DataType value is `Picklist`, use the value in the `AttributePicklistValueId` field for filtering. You can’t use this field to filter records if the DataType value is `Checkbox`, `Currency`, `Date`, `Datetime`, `Multipicklist`, `Number`, or `Percent`.

### ExternalId

- **Type:** id
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

## Usage

This object doesn’t support custom fields, validation rules, or triggers. In SOQL queries, you can filter records by using `Id` and `AttributeDefinition`. You can’t use `AttributeValue` in the `WHERE` clause.

