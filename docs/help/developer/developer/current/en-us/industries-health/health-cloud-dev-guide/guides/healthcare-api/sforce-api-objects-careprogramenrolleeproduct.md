---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 88197f1245be1eb8d979ea7c58c82261aa7a795cb8661f7db929fd8259373930
title: CareProgramEnrolleeProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-careprogramenrolleeproduct.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-careprogramenrolleeproduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: de5229abf5f18e71f6856bf3732f7295fc9fe26632e5c541dd80eaa2e9c9f31a
products:
  - Life Sciences
---

# CareProgramEnrolleeProduct

Represents the affiliation between a care program enrollee and a care program product, a care program provider, or both.

## Supported Calls

create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()

## Fields

### CareProgramEnrolleeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The care program enrollee associated with this care program product or care program provider.

### CareProgramProductId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The care program product associated with this care program enrollee and care program provider.

### CareProgramProviderId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The care program provider associated with this care program enrollee and care program product.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it's possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Name of the product the enrollee participates in.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record.

### ProgramId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The program that offers financial assistance for this product.

    This field is a relationship field.

    This field is available in API version 62.0 and later with the Manage Financial Assistance Program permission set.

-   **Relationship Name**: Program
-   **Refers To**: Program

### SourceSystem

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: System from which the record was sourced.

### SourceSystemIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the system from which the record was sourced.

### Status

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
-   **Description**: The status of the care program product or service related to the care program provider and the recipient of the product or service.
-   **Default value**: `Available`
-   **Possible values**:

    -   `Available`
    -   `Canceled`
    -   `Declined`
    -   `Offered`
    -   `Received`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [CareProgramEnrolleeProductChangeEvent](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-change-event.md) (API version 59.0)

    - : Change events are available for the object.

- [CareProgramEnrolleeProductFeed](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [CareProgramEnrolleeProductHistory](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [CareProgramEnrolleeProductOwnerSharingRule](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

    - : Sharing rules are available for the object.

- [CareProgramEnrolleeProductShare](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

