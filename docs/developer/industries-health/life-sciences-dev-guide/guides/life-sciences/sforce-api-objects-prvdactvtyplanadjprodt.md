---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c21a6c384a4c7199405b835f347fd0f06a8d908473db92d7b082f4fb4e62ab53
title: PrvdActvtyPlanAdjProdt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-prvdactvtyplanadjprodt.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-prvdactvtyplanadjprodt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 62e1aa3135438eb2320c577e46c43a858233758b5efc2f81efa46b58845f4e5a
products:
  - Life Sciences
---

# PrvdActvtyPlanAdjProdt

Represents the details of the products associated with the provider activity plan adjustment. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: Timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: Timestamp when the current user last viewed the record or list view. If this value is null, and LastReferenceDate isn’t null, the user accessed this record or list view indirectly.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the product-related activity plan adjustment request.

### ProductId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The product associated with the provider activity plan adjustment.

  This field is a polymorphic relationship field.

- **Relationship Name**: Product
- **Refers To**: LifeSciMarketableProduct, Product2

### ProductWeightage

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The weightage for all product-related activities associated with the provider activity plan adjustment.

### ProviderActvtyPlanAdjusmentId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The provider activity plan adjustment associated with the provider activity plan adjustment product.

  This field is a relationship field.

- **Relationship Name**: ProviderActvtyPlanAdjusment
- **Relationship Type**: Master-detail
- **Refers To**: ProviderActvtyPlanAdjusment (the parent object)

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [PrvdActvtyPlanAdjProdtFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [PrvdActvtyPlanAdjProdtHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.
