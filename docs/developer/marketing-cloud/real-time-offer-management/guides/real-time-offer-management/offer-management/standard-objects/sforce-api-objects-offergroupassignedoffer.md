---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb0dc3f6ff2907e128055ed3f24fa9d8844939f062eb84b9b420e713a0123542
title: OfferGroupAssignedOffer
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/real-time-offer-management/offer-management/standard-objects/sforce-api-objects-offergroupassignedoffer.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/sforce-api-objects-offergroupassignedoffer.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: afdeb65047afdfd1b6ff50fb87fabf3f088d759881008633dce7c49175cf2903
products:
  - Marketing
---

# OfferGroupAssignedOffer

Each instance represents the association of a specific offer to a designated offer group. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()` 2

## Fields

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed this record.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the offer group.

### OfferGroupId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the offer group that the offer is assigned to.

    This field is a relationship field.

-   **Relationship Name**: OfferGroup
-   **Relationship Type**: Master-detail
-   **Refers To**: OfferGroup (the master object)

### OfferId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The ID of the offer associated with offer group.

    This field is a relationship field.

-   **Relationship Name**: Offer
-   **Refers To**: Offer

