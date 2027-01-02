---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2f48263bdadea9e7928738db637b6711d787ebe7bf448480ffd4440638e4a4b6
title: NetworkUserHistoryRecent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-networkuserhistoryrecent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-networkuserhistoryrecent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c05afbd150cc58820b46895e789dd73261cf0ab6b09c9ddcbdc6b310ba668896
products:
  - Salesforce Platform
---
# NetworkUserHistoryRecent

Represents an Experience Cloud site user’s history of accessed records.

## Version

Introduced in API version 41.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `undelete()`

## Special Access Rules
- Only users with the Modify All Data permission can view and delete these data.

## Fields

### AccessTimestamp

- **Type:** datetime
- **Properties:** Create, Filter, Sort
- **Description:** The time at which the record was accessed.

### ActionType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** Indicates the action type taken by the user. The possible values are:

- Read
- Write
- **Possible values:**
  - **Read** — Read
  - **Write** — Write

### CombinedIdField

- **Type:** string
- **Properties:** Filter, Group, Sort

### DomainName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The domain used to access the record.

### FeedCommentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** Feed comment accessed by the user.
- **Relationship name:** FeedComment
- **Relationship type:** relationship
- **Refers to:** [FeedComment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-feedcomment.html)

### FeedItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** Feed item accessed by the user.
- **Relationship name:** FeedItem
- **Relationship type:** relationship
- **Refers to:** [FeedItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-feeditem.html)

### NetworkId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** ID of the Experience Cloud site used to access the record or comment.
- **Relationship name:** Network
- **Relationship type:** relationship
- **Refers to:** [Network](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-network.html)

### NetworkUserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** User’s Experience Cloud site user ID to access the record or comment.
- **Relationship name:** NetworkUser
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### RecordId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The record that was accessed.
- **Relationship name:** Record
- **Relationship type:** polymorphic
- **Refers to:** [Asset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asset.html), [Case](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-case.html), [Contract](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contract.html), CustomEntityDataTemplate, [KnowledgeArticleVersion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-knowledgearticleversion.html), [Order](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-order.html), [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html), [Task](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-task.html), [WorkOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorder.html)

### RecordKeyPrefix

- **Type:** string
- **Properties:** Create, Filter, Group, Sort
- **Description:** Record’s ID key prefix.

### Url

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The URL from which the user accessed the record.

### UserType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The type of user who accessed this record. The possible values include:

- Standard
- Partner
- Customer Portal Manager
- Customer Portal User
- Guest
- High Volume Portal
- CSN Only
- Self Service

## Usage

Use the NetworkUserHistoryRecent object to delete comments, posts, or record access by Experience Cloud site users who would like all such activity to be removed.

