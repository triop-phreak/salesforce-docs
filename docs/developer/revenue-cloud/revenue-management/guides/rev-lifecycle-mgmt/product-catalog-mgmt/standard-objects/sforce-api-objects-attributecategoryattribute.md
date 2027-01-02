---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3faf7512cd560af3327c34a132c3c4cc97b3cb31a6790719dcad420728076c01
title: AttributeCategoryAttribute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/standard-objects/sforce-api-objects-attributecategoryattribute.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-attributecategoryattribute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e553fd1e7d7985f4dddbf30b378e4d42a6dacb34a7bf60edd54dbce991f9e57
products:
  - Revenue Cloud
---

# AttributeCategoryAttribute

Represents a relationship between an attribute category and the attribute definition. This object is available in API version 60.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

Product Catalog Management must be enabled to access this object.

## Fields

### AttributeCategoryId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The ID of the attribute category that the attribute is associated with. The ID is unique within the organization.

This field is a relationship field.

-   **Relationship Name**: AttributeCategory
-   **Relationship Type**: Lookup
-   **Refers To**: AttributeCategory

### AttributeDefinitionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The ID of the attribute definition associated with the attribute category. The ID is unique within the organization.

This field is a relationship field.

-   **Relationship Name**: AttributeDefinition
-   **Relationship Type**: Lookup
-   **Refers To**: AttributeDefinition

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date the attribute category attribute was last referenced.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date the attribute category attribute was last viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: A unique name for the attribute. The maximum length is 80 characters (of any type).

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The owner of the attribute category attribute.

This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[AttributeCategoryAttributeFeed](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-feed.md):** Feed tracking is available for the object.

**[AttributeCategoryAttributeHistory](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-history.md):** History is available for tracked fields of the object.

**[AttributeCategoryAttributeShare](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-share.md):** Sharing is available for the object.

