---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f721d8ab7ec52ce73439d7fbafdfc40618d4db4a75ba68543707c58d5244f581
title: ReplyReportAbuse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-replyreportabuse.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-replyreportabuse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 68a549867a39583b203817cdddbac196468516aeb0aa205693776eb7ce8b8834
products:
  - Salesforce Platform
---
# ReplyReportAbuse

Represents a user-reported abuse on a Reply in a Chatter Answers zone.

## Version

Introduced in API version 24.0.

## Supported Calls

`create()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Reply from which the user reported abuse.

### Reason

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** The reason the user reported abuse on the Reply, such as `Spam`, `Hateful`, or `Inappropriate`.

### ReplyId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the Reply from which the user reported abuse.
- **Relationship name:** Reply
- **Relationship type:** masterdetail
- **Refers to:** [Reply](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-reply.html)

## Usage

Use this object to track user-reported abuse on replies created in a Chatter Answers zone.

