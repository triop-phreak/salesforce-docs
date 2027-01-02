---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f7ac508526575be95cd796642e7b1695af53dbe5fa67071d4131f7dafd56e00b
title: LightningUsageByBrowserMetrics
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-lightningusagebybrowsermetrics.md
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

