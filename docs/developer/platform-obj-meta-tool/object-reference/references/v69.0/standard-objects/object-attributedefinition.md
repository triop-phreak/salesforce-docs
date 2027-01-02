---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 343df2a5ee5af9dcff8f7cb558798065cf6ac772578e554bbd6b482081843046
title: AttributeDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-attributedefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-attributedefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 885cbc14960a82c379e327f39346ed3663bca91d9e64fd7b884bb6b279112040
products:
  - Salesforce Platform
---

# AttributeDefinition

Represents a product, asset, or object attribute, for example, a hardward specification or software detail.

## Version

Introduced in API version 55.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- Field Service must be enabled.

## Fields

### DataType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** The data type of the attribute definition.
- **Possible values:**
  - **Checkbox** — Checkbox
  - **Date** — Date
  - **Datetime** — Datetime
  - **Number** — Number
  - **Picklist** — Picklist
  - **Text** — Text

### DefaultValue

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The default value for this attribute.

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Description of this attribute.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort
- **Introduced:** API version 57.0
- **Description:** The unique name of the attribute definition record.

This name must begin with a letter and use only alphanumeric characters and underscores. It can't include spaces, end with an underscore, or have two consecutive underscores.

The developer name is used for internal purpose and must be unique for all records (including deleted records). If the system doesn't find the name unique, it automatically overrides the user input and creates a unique name. For external use, the developer name need not be fixed.

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates that the attribute definition is active. Active attributes definitions can be selected for assets.

The default value is `false`.
- **Default value:** false

### IsRequired

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the attribute definition is required for an asset.

The default value is `false`.
- **Default value:** false

### Label

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The label for the attribute. Displays a friendly name for the attribute, for example, [threshold monitor lightning component and recordset filter criteria rule](https://help.salesforce.com/s/articleView?id=service.fs_asset_attrib_manage_monit_filter.htm&type=5).

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the attribute.

### PicklistId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 56.0
- **Description:** The ID of the attribute picklist with the valid values for this attribute.

This field is a relationship field.
- **Relationship name:** Picklist
- **Relationship type:** relationship
- **Refers to:** [AttributePicklist](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-attributepicklist.html)

### SourceSystemIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 56.0
- **Description:** The identifier of the attribute definition in an external system.

### UnitOfMeasureId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the measurement unit for this attribute.

This field is a relationship field.
- **Relationship name:** UnitOfMeasure
- **Relationship type:** relationship
- **Refers to:** [UnitOfMeasure](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-unitofmeasure.html)

## Usage

Add asset descriptors to the Asset object instead of creating multiple custom attributes on an asset. This helps scale to a high volume of various assets in the system. When you create the AttributeDefinition, you can provide a unique API name. If the API name is not unique, the system appends a number to the end of the API name. The value of this number depends on how many times the same name has been used.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [AttributeDefinitionChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 62.0.

- [AttributeDefinitionHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [AttributeDefinitionOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [AttributeDefinitionShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

