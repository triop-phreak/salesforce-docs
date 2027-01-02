---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 917ccb19eb595154513361aa9e6ba788441f683f9d679e61b9187229b0d37ea3
title: UserRelatedRecordContent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-userrelatedrecordcontent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userrelatedrecordcontent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d22fa06de6ab9d3e0f8ecc83848abf598e40fe45b1782890030c4d7cd08fb92
products:
  - Salesforce Platform
---
# UserRelatedRecordContent

Represents the link between a managed content record, an account, event, or opportunity record, and a user record.

## Version

Introduced in API version 65.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### ContentOwnerId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The user who owns the managed content record associated with the given account, event, or opportunity record.

This field is a relationship field.
- **Relationship name:** ContentOwner
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### ManagedContentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the managed content record created for the associated Salesforce record. One unique managed content record is created per account, event, or opportunity record per user.

This field is a relationship field.
- **Relationship name:** ManagedContent
- **Relationship type:** relationship
- **Refers to:** [ManagedContent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-managedcontent.html)

### RelatedRecordId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the Salesforce record (e.g., account, opportunity, or event) associated with the managed content record.

This field is a polymorphic relationship field.
- **Relationship name:** RelatedRecord
- **Relationship type:** polymorphic
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), [Event](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-event.html), [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html)

