---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2632fe50a414f03a0ba64c351d3b0f0e3006fe238467c42d47b44cf0ffd577f5
title: LightningUsageByBrowserMetrics
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-lightningusagebybrowsermetrics.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lightningusagebybrowsermetrics.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8552ba7be40ba0d8e1864eca43dc38fa322a6708edeee715bde6a8de5c34b818
products:
  - Salesforce Platform
---
# LightningUsageByBrowserMetrics

Represents Lightning Experience usage grouped by user’s browser.

## Version

Introduced in API version 43.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- Not available in sandbox orgs.

## Fields

### Browser

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Browser used to access Lightning Experience.

### MetricsDate

- **Type:** date
- **Properties:** Filter, Group, Sort
- **Description:** Date user accessed Lightning Experience.

### PageName

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** Page user viewed in Lightning Experience.

### TotalCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Total number of pages accessed in Lightning Experience.

