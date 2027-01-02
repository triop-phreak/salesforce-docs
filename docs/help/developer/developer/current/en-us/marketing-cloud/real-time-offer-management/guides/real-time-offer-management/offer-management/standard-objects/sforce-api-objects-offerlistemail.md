---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 27dae04feba47dd94d03ebf78a766dc4fe8a3daefae49de85a9549e33a908270
title: OfferListEmail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/real-time-offer-management/offer-management/standard-objects/sforce-api-objects-offerlistemail.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/sforce-api-objects-offerlistemail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1059fadb517c4323c53bcceac27f8a7ea82d049bc722643843333d02b0bd87cb
products:
  - Marketing
---

# OfferListEmail

Represents a junction between an offer and a list email that contains the actual email content for the offer to be sent to the audience associated with the offer. This object is available in API version 66.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed this record.

### ListEmailId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The ID of the list email associated with the offer.

    This field is a relationship field.

-   **Relationship Name**: ListEmail
-   **Refers To**: ListEmail

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the offer list email.

### OfferId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the offer for which a list email is sent.

    This field is a relationship field.

-   **Relationship Name**: Offer
-   **Relationship Type**: Master-detail
-   **Refers To**: Offer (the master object)

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [OfferListEmailHistory](https://developer.salesforce.com/docs/marketing/associated-objects/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

