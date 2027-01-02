---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bcf52fd9e39c8a37cd1ddca0f9c656ccfad985a0d878c99a5ab4a7f829484e50
title: ProductAttributeSetItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-productattributesetitem.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productattributesetitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a50f8add32bf4fd8003a0d952a05e353e654bd3ecd17bccf828c0d3f08e1d980
products:
  - Salesforce Platform
---
# ProductAttributeSetItem

Represents a set of attributes that can be associated with a product.

## Version

Introduced in API version 50.0.

## Supported Calls

`create`, `delete`, `describeSObjects()`, `query()`, `retrieve()`, `update`, `upsert`

## Special Access Rules
- You must have the B2B Commerce license and a CMS workspace to access products.

## Fields

### Field

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The field’s API name.

### FieldApiName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 63.0
- **Description:** A derived field whose values comes from CustomFieldDefinition object.

### IsGroupedBy

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 64.0
- **Description:** Indicates if product variations are grouped by a specific attribute.

### ProductAttributeSetId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the product attribute set.
- **Relationship name:** ProductAttributeSet
- **Relationship type:** masterdetail
- **Refers to:** [ProductAttributeSet](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productattributeset.html)

### Sequence

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The order that product attributes appear in.

