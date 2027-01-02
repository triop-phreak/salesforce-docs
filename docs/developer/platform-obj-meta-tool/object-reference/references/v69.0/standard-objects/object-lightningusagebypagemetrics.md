---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 049d6493b0fa0aba8723e017c3d45dc40f061fe6accaddd76f61ae7d973a47a5
title: LightningUsageByPageMetrics
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-lightningusagebypagemetrics.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lightningusagebypagemetrics.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3c630005bb8c67f152a17a93f3d09ff2f38b82e272dbc024bc02a2e933aaaa91
products:
  - Salesforce Platform
---
# LightningUsageByPageMetrics

Represents standard pages users viewed most frequently in Lightning Experience.

## Version

Introduced in API version 43.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- Not available in sandbox orgs.

## Fields

### MetricsDate

- **Type:** date
- **Properties:** Filter, Group, Sort
- **Description:** Date user viewed page in Lightning Experience.

### PageName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Name of page user viewed.

### TotalCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Total number of pages viewed.

### UserId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** UserId of user who viewed page.

This is a relationship field.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

## See Also

For more information about `LightningUsageByPageMetrics` syntax and considerations, see [REST API Developer Guide: Lightning Usage by Page](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_lightning_usagebypagemetrics.htm).

