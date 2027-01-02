---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 502930ce833fdc81611a5627e4a5a2e9a8d3f63efcbac5767c2c20fe10fdab75
title: Bookmark
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-bookmark.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-bookmark.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab92450fe13cc64459872145be5a6d81e806925b340e678554bcfaf8e816936d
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

