---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 93b70bdd0963c69f4c6a71dc1dafc4720d4aeeb9329e9dbe0bc28ffd00b48c1c
title: OfferPartner
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/real-time-offer-management/offer-management/standard-objects/sforce-api-objects-offerpartner.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/sforce-api-objects-offerpartner.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 68fb264c43274c9e9c47eadcc28be74cb6fd5a8c5564b7c7258d272e6ee6c6aa
products:
  - Marketing
---

# OfferPartner

Represents an account that participates in a co-funded offer as a partner.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The account of the partner associated with this offer.

    This field is a relationship field.

-   **Relationship Name**: Account
-   **Refers To**: Account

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
-   **Description**: The name of the offer partner.

### OfferId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The offer this partner participates in.

    This field is a relationship field.

-   **Relationship Name**: Offer
-   **Relationship Type**: Master-detail
-   **Refers To**: Offer (the master object)

### Role

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The partner’s role in this offer.

Possible values are:

-   `CoFundingAgency`—Co-Funding Agency
-   `CoFundingPartner`—Co-Funding Partner

The default value is `CoFundingPartner`.
