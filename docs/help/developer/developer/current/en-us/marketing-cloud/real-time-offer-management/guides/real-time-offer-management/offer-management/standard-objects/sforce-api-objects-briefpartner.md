---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6dc5f836073e6573cddd5b7854c75ed2c53f672f4d71a6461cddb46a1ac471ce
title: BriefPartner
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/real-time-offer-management/offer-management/standard-objects/sforce-api-objects-briefpartner.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/sforce-api-objects-briefpartner.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 46fa01b8550b86cda5dc65caa9b1b768757d41c1747111ac1d4971a76181f171
products:
  - Marketing
---

# BriefPartner

Represents an account that participates in a co-funded brief as a partner.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The account of the partner associated with this brief.

    This field is a relationship field.

-   **Relationship Name**: Account
-   **Refers To**: Account

### BriefId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The brief this partner participates in.

    This field is a relationship field.

-   **Relationship Name**: Offer
-   **Relationship Type**: Master-detail
-   **Refers To**: Offer (the master object)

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
-   **Description**: The name of the brief partner.

### Role

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The partner’s role in the brief.

Possible values are:

-   `CoFundingAgency`—Co-Funding Agency
-   `CoFundingPartner`—Co-Funding Partner

The default value is `CoFundingPartner`.
