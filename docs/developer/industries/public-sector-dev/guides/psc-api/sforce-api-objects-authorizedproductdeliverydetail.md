---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2432b7d5e9a9078fdf6b9d4f165bd32d03c76740f162460b99b18caaae8e4944
title: AuthorizedProductDeliveryDetail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-authorizedproductdeliverydetail.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-authorizedproductdeliverydetail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 69f90d6b9b5cfa2dfcc529a18f0738ba75d284130e47a97d432ea5b258aa5e15
products:
  - Public Sector
---

# AuthorizedProductDeliveryDetail

Represents an individual delivery activity—such as a benefit session, visit, or case linked to a single authorized product delivery.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available only if Service Delivery And Claims is enabled in your org, and you have access to Outbound Payments entities.

## Fields

### AuthorizedProductDeliveryId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: ID of the authorized product delivery that this detail record belongs to.

    This field is a relationship field.

-   **Relationship Name**: AuthorizedProductDelivery
-   **Relationship Type**: Master-detail
-   **Refers To**: AuthorizedProductDelivery (the master object)

### EndDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The date and time when this delivery activity ends.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and LastReferencedDate is not null, the user accessed this record or list view indirectly.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Name of the authorized product delivery detail.

### Quantity

-   **Type**: int
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The quantity of the product or benefit delivered through this activity.

### RelatedRecordId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: ID of the record that represents this delivery activity.

    This field is a polymorphic relationship field.

-   **Relationship Name**: RelatedRecord
-   **Refers To**: ApplicationFormEvaluation, Visit

### StartDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The date and time when this delivery activity begins.

### UnitOfMeasureId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: TID of the unit of measure used to express the delivered quantity.

    This field is a relationship field.

-   **Relationship Name**: UnitOfMeasure
-   **Refers To**: UnitOfMeasure

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AuthorizedProductDeliveryDetailChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

    - : Change events are available for the object.

- [AuthorizedProductDeliveryDetailFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [AuthorizedProductDeliveryDetailHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [AuthorizedProductDeliveryDetailOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm)

    - : Sharing rules are available for the object.

- [AuthorizedProductDeliveryDetailShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

