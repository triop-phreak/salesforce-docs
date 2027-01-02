---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ddb0b79faebe872207c2bd194dc47118e567a10e249b2b011e1e6d765f154fc7
title: VisualforceAccessMetrics
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-visualforceaccessmetrics.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-visualforceaccessmetrics.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 74c6530e7f26a6785ddc6183f428862e80600a7b30e19baf73cf32183d950715
products:
  - Salesforce Platform
---
# VisualforceAccessMetrics

Represents summary statistics for Visualforce pages.

## Version

Introduced in API version 40.0.

## Supported Calls

`count()`, `describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- As of Spring ’20 and later, to access VisualforceAccessMetrics, users must have the Customize Application permission.

## Fields

### ApexPageId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the Visualforce page.

This is a relationship field.
- **Relationship name:** ApexPage
- **Relationship type:** relationship
- **Refers to:** [ApexPage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apexpage.html)

### DailyPageViewCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of views received by the specified Visualforce page.

### LogDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 44.0
- **Description:** The most recent page access date.

### MetricsDate

- **Type:** date
- **Properties:** Filter, Group, Sort
- **Description:** The date the metrics are queried.

### ProfileId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 44.0
- **Description:** The ID of the use who viewed the Visualforce page.

This is a relationship field.
- **Relationship name:** Profile
- **Relationship type:** relationship
- **Refers to:** [Profile](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-profile.html)

## Usage

Use this object to query information on the Visualforce pages in your org.

```
SELECT ApexPageId, DailyPageViewCount, Id, ProfileId, MetricsDate, LogDate FROM VisualforceAccessMetrics
```

