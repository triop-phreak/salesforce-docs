---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c817a9aa0478cdf8e9589c343cde078cd2121e49debaebc0933046a02e41cfb6
title: ProviderProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-providerproduct.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-providerproduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b3a57513ec17c5f410dd1b98e4df9235e259257ad4748edcc63e0edc6e381f70
products:
  - Public Sector
---

# ProviderProduct

Represents a provider's association with a specific product that the provider is authorized to offer or deliver.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available only if Outbound Payments is enabled in your org, and you have access to Outbound Payments entities.

## Fields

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
-   **Description**: Name of the provider product.

### ProductId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: ID of the product that the provider is authorized to offer or deliver.

    This field is a relationship field.

-   **Relationship Name**: Product
-   **Refers To**: Product2

### ProviderId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: ID of the provider associated with this product.

    This field is a relationship field.

-   **Relationship Name**: Provider
-   **Relationship Type**: Master-detail
-   **Refers To**: HealthcareProvider (the master object)

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ProviderProductChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

    - : Change events are available for the object.

- [ProviderProductFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [ProviderProductHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [ProviderProductOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm)

    - : Sharing rules are available for the object.

- [ProviderProductShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

