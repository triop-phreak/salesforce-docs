---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cf9524b7aa67f113732a389e143f55673707193fcf5398fb2ef4c3df7c06d830
title: CrbnCreditAllocItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-crbncreditallocitem.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-crbncreditallocitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6db819a9c3240c949b13f8773e31b5512d4f70633d58a671374fbaca4d9f6ce
products:
  - Net Zero
---

# CrbnCreditAllocItem

Represents information about carbon credit allocation and emissions related to each emission activity. This object is available in API version 56.0 and later.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`

## Fields

### CrbnCreditAllocId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: The carbon credit allocation record that's associated with the emissions activity. This field is a relationship field.
-   **Relationship Name**: CrbnCreditAlloc
-   **Relationship Type**: Lookup
-   **Refers To**: CrbnCreditAlloc

### EmissionsActivityId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The emissions activity record that's associated with the carbon credit allocation. This field is a relationship field.
-   **Relationship Name**: EmissionsActivity
-   **Relationship Type**: Lookup
-   **Refers To**: EmissionsActivity

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, this record might only have been referenced (LastReferencedDate) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the emissions activity associated with the carbon credit allocation item.

### NetEmssnInTco2e

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The remaining emissions that couldn't be offset from the annual emissions inventory for the emissions activity.

### TotalCrbnCrAllocInTco2e

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The carbon credits allocated for the emissions activity.

### TotalEmssnInTco2e

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total emissions derived from the annual emissions inventory that an organization can offset for the emissions activity.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.



- [CrbnCreditAllocItemFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [CrbnCreditAllocItemHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.





