---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 28a39c606a378bb87891518dea707b532508c208a8d45a59a6828394f13e8ddb
title: QuoteRecipientGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/mutlisite-multisubscriber-objects/standard-objects/sforce-api-objects-quoterecipientgroup.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/sforce-api-objects-quoterecipientgroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4756c1fe0ff83ed491da3a5bb811a06cda271369d3de1b58c52af78dd287ee66
products:
  - Industry Solutions
---

# QuoteRecipientGroup

Represents a recipient group for which offers or products with the same configuration are being added. This also includes reusing these groups to add or remove recipients. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActualMemberCount

-   **Type**: int
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The actual number of members in the quote recipient group.

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of the quote recipient group.

### ExpectedMemberCount

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The expected number of members in the quote recipient group.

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
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the quote recipient group.

### QuoteId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of a quote recipient group. This field is a relationship field.
-   **Relationship Name**: Quote
-   **Relationship Type**: Master-detail
-   **Refers To**: Quote (the master object)

### RecipientType

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the recipient type of the quote recipient group. This field is available in API version 67.0 and later.
-   **Default value**: `Location`
-   **Possible values**:

    -   `Location`
    -   `Site`
    -   `Subscriber`

### Status

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Indicates whether the quote recipient group is active.
-   **Default value**: `Active`
-   **Possible values**:

    -   `Active`
    -   `Inactive`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [QuoteRecipientGroupChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

    - : Change events are available for the object.

- [QuoteRecipientGroupFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [QuoteRecipientGroupHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [QuoteRecipientGroupOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm)

    - : Sharing rules are available for the object.

- [QuoteRecipientGroupShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

