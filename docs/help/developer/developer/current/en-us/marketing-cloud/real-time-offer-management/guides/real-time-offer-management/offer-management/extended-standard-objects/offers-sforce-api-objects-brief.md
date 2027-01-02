---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 746de932ca2358efa88cd323f0d9df1caf653151a8419f6aa4bdeb17117d69e5
title: Offer Management Fields on Brief
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/real-time-offer-management/offer-management/extended-standard-objects/offers-sforce-api-objects-brief.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/offers-sforce-api-objects-brief.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 736ad7229a9ee6ea3cff728c35efce23cb3e5bff658a2da3bbc0ca4338ac6fff
products:
  - Marketing
---

# Offer Management Fields on Brief

Standard fields extend the Brief object for use in Offer Management to represent promotion and campaign briefs. The Offer Management fields on Brief are available in API version 68.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### RelatedBriefId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of a related brief that shares scope, objectives, or dependencies with this brief.

    This field is a relationship field.

-   **Relationship Name**: RelatedBrief
-   **Refers To**: Brief

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Offer type briefs can be derived from promotion type briefs.
-   **Possible values**:

    -   `Converted`
    -   `Draft`

### UsageType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Brief records can be created in context of Campaign, Offer or Promotion.
-   **Possible values**:

    -   `Campaign`
    -   `Offer`
    -   `Promotion`

