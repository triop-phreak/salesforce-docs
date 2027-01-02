---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ea794036a6b5b386793179c76476c68c4c01001ce25b5d60e29965fdadb031be
title: Bookmark
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-bookmark.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-bookmark.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1a57da14f28049807604083eeab7eda0f72cc822851601a8bcbec81ad849733b
products:
  - Salesforce Platform
---

# Bookmark

Represents a link between opportunities that share common information.

This object is available to organizations with the Similar Opportunities feature enabled.

## Version

Introduced in API version 15.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### FromId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The originating opportunity. Label is **Bookmarked From ID**
- **Relationship name:** From
- **Relationship type:** relationship
- **Refers to:** [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html)

### ToId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The opportunity to which the originating opportunity is linked. Label is **Bookmarked To ID**.
- **Relationship name:** To
- **Relationship type:** relationship
- **Refers to:** [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html)

## Usage

The Bookmark object works with the Opportunity object only.

Use this read-only object to query the bookmarks between opportunities in your organization. In the online application, users can search for opportunities that share attributes with their opportunity. The user can then bookmark the appropriate opportunities for future reference.

