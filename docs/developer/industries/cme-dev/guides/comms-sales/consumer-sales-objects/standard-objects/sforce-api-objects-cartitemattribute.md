---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e8798438f88bed1d927b1c7fc00c5f1cd49c6e4908784ac1077414c60c11fa71
title: CartItemAttribute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/consumer-sales-objects/standard-objects/sforce-api-objects-cartitemattribute.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/sforce-api-objects-cartitemattribute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cd1771e211c78a1f638d540418c532effd1d8c39b329e2ca667ca30211cc2c2f
products:
  - Industry Solutions
---

# CartItemAttribute

Each row represents an item within a virtual object, which stores the attributes that can be associated with a cart item. This object is available in API version 66.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules

The CartItemAttribute object is available with CMERLMB2CAddOn license.

## Fields

### AttributeDefinitionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The ID of the attribute definition for the cart item. This field is a relationship field.
-   **Relationship Name**: AttributeDefinition
-   **Refers To**: AttributeDefinition

### AttributeName

-   **Type**: string
-   **Properties**: Filter, Group, idLookup, Nillable, Sort
-   **Description**: The name of the cart item attribute.

### AttributePicklistValueId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the attribute picklist value for the cart item. This field is a relationship field.
-   **Relationship Name**: AttributePicklistValue
-   **Refers To**: AttributePicklistValue

### AttributeValue

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The value of the cart item attribute.

### CartItemId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the cart item associated with the cart item attribute. This field is a relationship field.
-   **Relationship Name**: CartItem
-   **Relationship Type**: Master-detail
-   **Refers To**: CartItem (the master object)

### ExternalId

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: An auto-generated ID of the attribute record saved in an external system.

### IsPriceImpacting

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether the cart item attribute impacts the pricing (true) or not (false).
-   **Default value**: `false`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [CartItemAttributeChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

    - : Change events are available for the object.

- [CartItemAttributeFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [CartItemAttributeHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [CartItemAttributeOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm)

    - : Sharing rules are available for the object.

- [CartItemAttributeShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

