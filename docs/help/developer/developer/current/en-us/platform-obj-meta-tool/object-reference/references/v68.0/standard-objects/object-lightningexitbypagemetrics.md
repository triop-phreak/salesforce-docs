---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2de1d55ea5200507c66cadb6693a1102733a9fbbd9447585a24b8a2e84f22cfd
title: LightningExitByPageMetrics
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-lightningexitbypagemetrics.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lightningexitbypagemetrics.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 148c49d9b6a04cf44b5ca8c0c3e4c8fc7601471744f365406553d8dd24042b2a
products:
  - Salesforce Platform
---
# LightningExitByPageMetrics

Represents frequency metrics about the standard pages within which users switched from Lightning Experience to Salesforce Classic.

## Version

Introduced in API version 44.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- Not available in sandbox orgs.

## Fields

### MetricsDate

- **Type:** date
- **Properties:** Filter, Group, Sort
- **Description:** The date that the data was recorded.

### PageName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name of the page from which the user switched from Lightning Experience to Salesforce Classic.

### RecordCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of records per user and page.

### UserId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** UserId of the user who views page.

This is a relationship field.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

