---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 00dbd3aac1e1bf95d1cd83a00af300f36ad7b9ba229ff9518bed14c8db313fb3
title: AuthorizedProductDelivery
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-authorizedproductdelivery.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-authorizedproductdelivery.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 92f2900ce48bdabe6fd4588ca9e74808cd31f1e0ee17d757dc9d32585dcb7d01
products:
  - Public Sector
---

# AuthorizedProductDelivery

Represents a single authorized delivery of a benefit or product by a provider, and serves as the parent record for one or more associated delivery detail records.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available only if Service Delivery And Claims is enabled in your org, and you have access to Outbound Payments entities.

## Fields

### AuthorizationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Required. ID of the authorization record that permits this delivery.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Authorization
-   **Refers To**: BenefitAssignment, ProviderProductAuthorization

### ClaimItemId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the claim item associated with this authorized delivery.

    This field is a relationship field.

-   **Relationship Name**: ClaimItem
-   **Refers To**: ClaimItem

### ConstituentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the constituent (Account) who receives the benefit or product through this authorized delivery.

    This field is a relationship field.

-   **Relationship Name**: Constituent
-   **Refers To**: Account

### EndDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: Required. The date and time when this authorized delivery period ends.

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
-   **Description**: Name of the authorized product delivery.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the owner of this object.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### ProductId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Required. ID of the product or benefit authorized for delivery.

    This field is a relationship field.

-   **Relationship Name**: Product
-   **Refers To**: Product2

### ProviderId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the provider delivering the product or benefit.

    This field is a relationship field.

-   **Relationship Name**: Provider
-   **Refers To**: HealthcareProvider

### Quantity

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The quantity of the product or benefit delivered.

### StartDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: Required. The date and time when this authorized delivery period begins.

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The status of the authorized product delivery.

    No default value. This is a dynamic enum field.

-   **Possible values**:

    -   `Draft`
    -   `Submitted`
    -   `Delivered`
    -   `Canceled`
    -   **note:** These values aren't configured by default. Admins must configure values.


### UnitOfMeasureId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the unit of measure used to express the delivered quantity.

    This field is a relationship field.

-   **Relationship Name**: UnitOfMeasure
-   **Refers To**: UnitOfMeasure

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AuthorizedProductDeliveryChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

    - : Change events are available for the object.

- [AuthorizedProductDeliveryHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [AuthorizedProductDeliveryOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm)

    - : Sharing rules are available for the object.

- [AuthorizedProductDeliveryShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

