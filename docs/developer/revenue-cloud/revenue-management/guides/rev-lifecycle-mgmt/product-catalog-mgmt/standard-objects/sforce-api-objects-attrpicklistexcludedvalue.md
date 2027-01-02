---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ce1e2c86e68999aaa29d785a9af924ceb8ec2dbee8a1f4fc1422e5b49fc7dd9
title: AttrPicklistExcludedValue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/standard-objects/sforce-api-objects-attrpicklistexcludedvalue.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-attrpicklistexcludedvalue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9a702ca85455dd10a5e2bbb631b5c5b879a87ad17909ad738affc41b0386a3d8
products:
  - Revenue Cloud
---

# AttrPicklistExcludedValue

Represents the excluded picklist values for a product classification attribute or a product attribute definition. This object is available in API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

Product Catalog Management must be enabled to access this object.

## Fields

### AttributeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the product classification attribute or the product attribute definition of the picklist data type.

This field is a polymorphic relationship field.

-   **Relationship Name**: Attribute
-   **Relationship Type**: Lookup
-   **Refers To**: ProductAttributeDefinition, ProductClassificationAttr

### AttributePicklistValueId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the attribute picklist value that’s excluded in the product classification attribute or product attribute definition.

This field is a relationship field.

-   **Relationship Name**: AttributePicklistValue
-   **Relationship Type**: Lookup
-   **Refers To**: AttributePicklistValue

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date the excluded attribute picklist value was last referenced.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date the excluded attribute picklist value was last viewed.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the excluded attribute picklist value.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The owner of the excluded attribute picklist value.

This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[AttrPicklistExcludedValueFeed](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-feed.md):** Feed tracking is available for the object.

**[AttrPicklistExcludedValueHistory](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-history.md):** History is available for tracked fields of the object.

**[AttrPicklistExcludedValueShare](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-share.md):** Sharing is available for the object.

