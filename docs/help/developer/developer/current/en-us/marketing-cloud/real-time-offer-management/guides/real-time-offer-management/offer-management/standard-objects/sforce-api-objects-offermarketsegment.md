---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: deb192395863539156fbd538cb8543861dcf894e399c0d12ca510c9733daba0b
title: OfferMarketSegment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/real-time-offer-management/offer-management/standard-objects/sforce-api-objects-offermarketsegment.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/sforce-api-objects-offermarketsegment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0a9e06aa13c5c6e87d20e858970834d8e03f6bb4ebc0c0b5e40fdc86287c674e
products:
  - Marketing
---

# OfferMarketSegment

Represents a junction between an offer and a market segment that contains the list of customers who are the target audience of the offer. This object is available in API version 66.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### IsExcluded

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the market segment is excluded from the offer (true) or not (false).

The default value is `false`.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed this record.

### MarketSegmentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the Data Cloud segment associated with the offer.

    This field is a relationship field.

-   **Relationship Name**: MarketSegment
-   **Refers To**: MarketSegment

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the offer market segment.

### OfferId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the offer associated with the Data Cloud segment.

    This field is a relationship field.

-   **Relationship Name**: Offer
-   **Relationship Type**: Master-detail
-   **Refers To**: Offer (the master object)

