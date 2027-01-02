---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d75316d0725158ef17c537474c03893a0a605a0fe01c43d535a0291f424f5674
title: LightningUsageByFlexiPageMetrics
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-lightningusagebyflexipagemetrics.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lightningusagebyflexipagemetrics.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 720297a304f98e4aa25a0bc0bcc9e6a47057c7e9f55fa9bb2f87fa63f53e886b
products:
  - Salesforce Platform
---
# LightningUsageByFlexiPageMetrics

Represents custom pages users viewed most frequently in Lightning Experience.

## Version

Introduced in API version 43.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- Not available in sandbox orgs.

## Fields

### FlexiPageNameOrId

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Name or Id of custom page user viewed in Lightning Experience.

### FlexiPageType

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** Custom page type.

### MetricsDate

- **Type:** date
- **Properties:** Filter, Group, Sort
- **Description:** Date user viewed page in Lightning Experience.

### TotalCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Total number of custom pages viewed.

