---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6d60e55fb03d77c39413441f7568803673e3cd04b6097bc1d5d226aeb4b68abd
title: WaitlistWorkType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-scheduler-dev-guide/guides/salesforce-scheduler/objects/sforce-api-objects-waitlistworktype.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/sforce-api-objects-waitlistworktype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 461bec1c3161ebe5cbfecac35f02f9985a8d6f20b00e0542a3e803db14c995de
products:
  - Scheduler
---

# WaitlistWorkType

Represents the relationship between the Waitlist object and the Work Type object for Salesforce Scheduler. This object is available in API version 58.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

Salesforce Scheduler must be enabled.

## Fields

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when the waitlist work type record was last modified. Its label in the user interface is Last Modified Date.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when the waitlist work type record was last viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Auto-generated number that identifies the waitlist-work type record. For example, WWT-0001 and WWT-0002.

### WaitlistId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the waitlist that’s related to the wok type. This field is a relationship field.
-   **Relationship Name**: Waitlist
-   **Relationship Type**: Lookup
-   **Refers To**: Waitlist

### WorkTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The ID of the work type that’s related to the waitlist. This field is a relationship field.
-   **Relationship Name**: WorkType
-   **Relationship Type**: Lookup
-   **Refers To**: WorkType

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

[WaitlistWorkTypeFeed](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_associated_objects_feed.htm): Feed tracking is available for the object.

[WaitlistWorkTypeHistory](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_associated_objects_history.htm): History is available for tracked fields of the object.

