---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 44fb9580aca75bc0a1c792a486244fb63d0864a0a57f130a634b7cece152fdd9
title: PrvdActvtyGoalMeasureProdt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-prvdactvtygoalmeasureprodt.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-prvdactvtygoalmeasureprodt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3c50dd38b6ebf962c7bf3ff73df38e17fa1f2c6187cd05674d74206299a70931
products:
  - Life Sciences
---

# PrvdActvtyGoalMeasureProdt

Represents the details of the products associated with the activity goal measure. This object is available in API version 65.0 and later.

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
- **Description**: Timestamp when the current user last viewed the record or list view. If this value is null, and `LastReferenceDate` isn’t null, the user accessed this record or list view indirectly.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the provider activity goal measure product.

### ProductId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The product associated with the provider activity goal measure.

  This field is a polymorphic relationship field.

- **Relationship Name**: Product
- **Refers To**: LifeSciMarketableProduct, Product2

### ProductWeightage

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The weightage for all product-related activities associated with the provider activity goal measure.

### ProviderActvtyGoalMeasureId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The provider activity goal measure associated with the provider activity goal measure product.

  This field is a relationship field.

- **Relationship Name**: ProviderActvtyGoalMeasure
- **Relationship Type**: Master-detail
- **Refers To**: ProviderActivityGoalMeasure (the master object)

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [PrvdActvtyGoalMeasureProdtFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [PrvdActvtyGoalMeasureProdtHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.
