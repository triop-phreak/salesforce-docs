---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ccc4b36e9ed0578a30bb9e9e6bd5761b9e8a781cee3bde41c7cf23383eb5d0f7
title: DocumentAttachmentMap
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-documentattachmentmap.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-documentattachmentmap.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 32d6d7d1a24131abad3476706a35a97e2e6b9d1877c46b547e85727ffe4f0071
products:
  - Salesforce Platform
---

# DocumentAttachmentMap

Maps the relationship between an EmailTemplate and its attachment, which is stored as a Document.

## Version

Introduced in API version 8.0.

## Supported Calls

`create()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- Customer Portal users can’t access this object.

## Fields

### DocumentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** ID of the document that this object tracks.
- **Relationship name:** Document
- **Relationship type:** relationship
- **Refers to:** [Document](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-document.html)

### DocumentSequence

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Represents the order that the attachments will be included in the email defined by the EmailTemplate specified by the `DocumentId`. Label is **Attachment Sequence**. The first attachment is given a value of 0, and each subsequent attachment is given a value incremented by 1.

### ParentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Introduced:** API version 8.0
- **Description:** ID of the EmailTemplate parent. The attachment identified by `DocumentId` is attached to the EmailTemplate specified in this field.
- **Relationship name:** Parent
- **Relationship type:** relationship
- **Refers to:** [EmailTemplate](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-emailtemplate.html)

## Usage

Use this object to map the relationship of an EmailTemplate to its attachments, and to specify the order of the attachments.

