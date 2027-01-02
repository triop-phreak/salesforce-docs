---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 12dc9534824405c17b976472744cf160030f2ffd98bdc6d645fc65bc054b9041
title: BriefSourceReference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/real-time-offer-management/offer-management/standard-objects/sforce-api-objects-briefsourcereference.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/sforce-api-objects-briefsourcereference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9892058b2ae8b12f5f62ea50629b5900d07eeb27687af6bcf323537f4c0e3045
products:
  - Marketing
---

# BriefSourceReference

Represents the association of a marketing brief with an existing offer or promotion that served as its foundational context. This enables marketing teams to track the source material used when drafting new offers, facilitating reuse of successful promotions and supporting multi-source grounding for brief creation.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### BriefId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The brief associated with the reference record, such as an offer or a promotion.

    This field is a relationship field.

-   **Relationship Name**: Brief
-   **Relationship Type**: Master-detail
-   **Refers To**: Brief (the master object)

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the brief source reference.

### ReferenceRecordId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The reference record, such as a promotion or an offer, used to create this brief.

    This field is a polymorphic relationship field.

-   **Relationship Name**: ReferenceRecord
-   **Refers To**: Offer, Promotion

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [BriefSourceReferenceChangeEvent](https://developer.salesforce.com/docs/marketing/associated-objects/sforce-api-associated-objects-change-event.md)

    - : Change events are available for the object.

- [BriefSourceReferenceFeed](https://developer.salesforce.com/docs/marketing/associated-objects/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [BriefSourceReferenceHistory](https://developer.salesforce.com/docs/marketing/associated-objects/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [BriefSourceReferenceOwnerSharingRule](https://developer.salesforce.com/docs/marketing/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

    - : Sharing rules are available for the object.

- [BriefSourceReferenceShare](https://developer.salesforce.com/docs/marketing/associated-objects/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

