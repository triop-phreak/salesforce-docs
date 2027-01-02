---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9b5ec861cbb76c5b859bef103547e80679bf14c7e370561fcb02b23f9b11b0ec
title: AttributePicklistValue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-attributepicklistvalue.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-attributepicklistvalue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fa901035e61166f1e88e97eebb1d478d2a8510ee1cb63291649e0c572683f481
products:
  - Salesforce Platform
---

# AttributePicklistValue

Represents the values of an asset attribute picklist.

## Version

Introduced in API version 57.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- Field Service must be enabled.

## Fields

### Abbreviation

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** A short name of the picklist value that's displayed at run time. Use up to 255 alphanumeric characters. Can include the following special characters: @ ! - < > * ? + = % # ( ) / \ & ‘ £ € $ ”.

### Code

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** A picklist value code unique to the picklist. Maximum size is 80 alphanumeric characters. Can include the following special characters: @ ! - < > * ? + = % # ( ) / \ & ‘ £ € $ ”.

### DisplayValue

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The displayed picklist value if it’s different from the Name field. For example, the Name ‘5’ could have a DisplayValue ‘Five’.

### IsDefault

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the picklist value is the default for the associated picklist. Only one value can be the default for a picklist.

The default value is `false`.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the attribute picklist value.

### PicklistId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the picklist that the value is associated with.

This field is a relationship field.
- **Relationship name:** Picklist
- **Relationship type:** masterdetail
- **Refers to:** [AttributePicklist](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-attributepicklist.html)

### Sequence

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The order in which the picklist value appears in the picklist.

### Status

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The status of the attribute picklist value.

The default value is `Draft`.
- **Possible values:**
  - **Active** — Active
  - **Draft** — Draft (default)
  - **Inactive** — Inactive
- **Default value:** Draft

### Value

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The text value for a picklist item if the picklist data type is text. This value must be unique within a picklist. Maximum size is 255 alphanumeric characters. Can include the following special characters: @ ! - < > * ? + = % # ( ) / \ & ‘ £ € $ ”.

## Usage

The AttributePicklistValue object is the child object and the AttributePicklist object contains the picklist. Let’s say you need an asset attribute to track the T-shirt size, which can be small, medium, or large. Create an AttributePicklist parent record as a Text type for the T-shirt size attribute. Then create AttributePicklistValue records, one for each picklist value small, medium, and large, and associate them with the parent record..

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [AttributePicklistValueHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

