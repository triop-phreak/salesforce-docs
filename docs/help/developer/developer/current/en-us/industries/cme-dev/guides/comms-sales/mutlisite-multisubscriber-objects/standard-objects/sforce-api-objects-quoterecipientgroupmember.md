---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c008a78691003f7a9cbc69377f4fbec3bb30937b2d2ba4191b782aefe79f0b8a
title: QuoteRecipientGroupMember
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/mutlisite-multisubscriber-objects/standard-objects/sforce-api-objects-quoterecipientgroupmember.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/sforce-api-objects-quoterecipientgroupmember.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b5e387649f499d97b6c881231fafff7fd168655fd095e94c2c413d0d021d346
products:
  - Industry Solutions
---

# QuoteRecipientGroupMember

Represents a junction between a quote line item recipient and a quote recipient group. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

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
-   **Description**: The name of the quote recipient group member.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of a quote recipient group member. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### QuoteLineItemRecipientId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The quote line item recipient associated with the quote recipient group. This field is a relationship field.
-   **Relationship Name**: QuoteLineItemRecipient
-   **Refers To**: QuoteLineItemRecipient

### QuoteRecipientGroupId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The quote line item recipient group associated with the quote recipient group. This field is a relationship field.
-   **Relationship Name**: QuoteRecipientGroup
-   **Refers To**: QuoteRecipientGroup

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [QuoteRecipientGroupMemberHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [QuoteRecipientGroupMemberOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm)

    - : Sharing rules are available for the object.

- [QuoteRecipientGroupMemberShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

