---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b0b478d4a1b11f231de6c665dbfa175ed311e06a47f2878cd0a9167ad09ccc11
title: ListEmailRecipientSource
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-listemailrecipientsource.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-listemailrecipientsource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c0fb85d9f57b7332ac5210daca03454658026d44d5d4d28fdec8160b53b35651
products:
  - Salesforce Platform
---
# ListEmailRecipientSource

For a list email in Salesforce, represents the dynamically defined sources of recipient email addresses. Each record represents a link to a single list view or campaign that is examined when the list email is sent. Has a one-to-many relationship with ListEmail.

The visibility and accessibility of this object is inherited from the related list email.

## Version

Introduced in API version 41.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### ListEmailId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The related list email record. Required on record creation; read-only otherwise.

This is a relationship field.
- **Relationship name:** ListEmail
- **Relationship type:** masterdetail
- **Refers to:** [ListEmail](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-listemail.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The auto-generated name of the list email recipient source.

### SourceListId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. The id of a list view to send the list email to. Read-only except when list email is in draft state.

This is a polymorphic relationship field.
- **Relationship name:** SourceList
- **Relationship type:** polymorphic
- **Refers to:** [Campaign](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaign.html), [ListView](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-listview.html), PersonList, [Topic](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-topic.html)

### SourceType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Required. Read-only except when list email is in draft state.

Valid values:

- Include

