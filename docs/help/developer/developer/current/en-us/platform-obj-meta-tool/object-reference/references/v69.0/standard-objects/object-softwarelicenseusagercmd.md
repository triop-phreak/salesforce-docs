---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 831dadfb1923b56ffb90ed2ac12b090bd5c6d381d00a3ceca8684ca9d2bd7de5
title: SoftwareLicenseUsageRcmd
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-softwarelicenseusagercmd.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-softwarelicenseusagercmd.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 90a3ec7b76b3fad48601331f8cdde389fc08f047fcae6c6ef4f89106eb0e283e
products:
  - Salesforce Platform
---
# SoftwareLicenseUsageRcmd

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ExternalIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the Software License Usage Recommendation.

### Reason

- **Type:** textarea
- **Properties:** Create, Update

### RecommendationSource

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

### SoftwareLicenseUsageId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** SoftwareLicenseUsage
- **Relationship type:** masterdetail
- **Refers to:** [SoftwareLicenseUsage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-softwarelicenseusage.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [SoftwareLicenseUsageRcmdHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [SoftwareLicenseUsageRcmdFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

