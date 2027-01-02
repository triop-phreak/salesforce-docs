---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e2b1833a1e1f728b5ef7b2d50df5fe19a31f803459168efe296d032d9f20f36d
title: PublicationProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-publicationproduct.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-publicationproduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d47140712731202859bcd1e0ccab9820cda6e30361d9e1cf2935748cb932c9f3
products:
  - Education
---



# PublicationProduct

Represents a junction between a publication and a product or technology that the publication describes or validates, such as a drug, device, or software tool. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available in Education Cloud or in Life Sciences Cloud with the Life Sciences Cloud for Customer Engagement add-on license and the Life Sciences Customer Engagement managed package.

## Fields

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferencedDate` is not null, the user accessed this record or list view indirectly.

### LifeSciMarketableProductId

- **Type**: reference
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The life science marketable product related to the publication product. Read-only field that's populated when the reference product is a life science marketable product.

  This field is a relationship field.

- **Relationship Name**: LifeSciMarketableProduct
- **Refers To**: LifeSciMarketableProduct

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the publication product.

### ProductId

- **Type**: reference
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The product related to the publication product. Read-only field that's populated when the reference product is a product.

  This field is a relationship field.

- **Relationship Name**: Product
- **Refers To**: Product2

### PublicationId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The publication related to the publication product.

  This field is a relationship field.

- **Relationship Name**: Publication
- **Relationship Type**: Master-detail
- **Refers To**: Publication (the master object)

### ReferenceProductId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The product related to the publication product.

  This field is a polymorphic relationship field.

- **Relationship Name**: ReferenceProduct
- **Relationship Type**: Lookup
- **Refers To**: LifeSciMarketableProduct, Product2

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [PublicationProductChangeEvent](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [PublicationProductFeed](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [PublicationProductHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.
