---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 02a34c7c02087f1d868c0cb1f1c730cea4fa6c2d5260035bd2bd8a9da58f556d
title: LightningToggleMetrics
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-lightningtogglemetrics.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lightningtogglemetrics.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 29e0626e542a239e0d5d792750e01fb42ba3787fc01e5f8256b68156fdeeb432
products:
  - Salesforce Platform
---
# LightningToggleMetrics

Represents users who switched from Lightning Experience back to Salesforce Classic.

## Version

Introduced in API version 43.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- Not available in sandbox orgs.

## Fields

### Action

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** User switched from Lightning Experience to Salesforce Classic or from Salesforce Classic to Lightning Experience.

### MetricsDate

- **Type:** date
- **Properties:** Filter, Group, Sort
- **Description:** Date user switched.

### RecordCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Number of user switches.

### UserId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** UserId of user who switched.

This is a relationship field.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

