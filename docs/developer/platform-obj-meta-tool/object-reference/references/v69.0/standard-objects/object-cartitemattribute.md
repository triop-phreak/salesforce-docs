---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 652a6d547e8f0254cdf8818686783673c76278a612b2e72811297b7a64514e8e
title: CartItemAttribute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-cartitemattribute.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-cartitemattribute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b1293ed0cc45fb7c18c721f7e519e641fb70f904d3c06ebb6575f98b9b24b4d1
products:
  - Salesforce Platform
---

# CartItemAttribute

Represents the attributes associated with a cart item, stored as key-value pairs.

## Version

Introduced in API version 66.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- The CartItemAttribute object is available:only if the B2B Commerce license, the Salesforce CPQ feature, and Commerce Dynamic Bundles are enabled in your Salesforce org.

## Fields

### AttributeDefinitionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the attribute definition associated with the cart item attribute.

This field is a relationship field.
- **Relationship name:** AttributeDefinition
- **Relationship type:** relationship
- **Refers to:** [AttributeDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-attributedefinition.html)

### AttributeName

- **Type:** string
- **Properties:** Filter, Group, idLookup, Nillable, Sort
- **Description:** The name of the cart item attribute.

### AttributePicklistValueId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the picklist value associated with the cart item attribute.

This field is a relationship field.
- **Relationship name:** AttributePicklistValue
- **Relationship type:** relationship
- **Refers to:** [AttributePicklistValue](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-attributepicklistvalue.html)

### AttributeValue

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The value of the cart item attribute, such as Blue or Large.

### CartItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the cart item to which this attribute is assigned.

This field is a relationship field.
- **Relationship name:** CartItem
- **Relationship type:** masterdetail
- **Refers to:** [CartItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-cartitem.html)

### ExternalId

- **Type:** id
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** An auto-generated ID for the attribute record that's stored in an external system, such as the HBase database.

### IsPriceImpacting

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 66.0
- **Description:** Indicates whether the attribute affects cart pricing (`true`) or not (`false`). This field determines whether the Commerce Pricing API calls must be triggered to update the price.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [CartItemAttributeChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [CartItemAttributeFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [CartItemAttributeHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [CartItemAttributeOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [CartItemAttributeShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

