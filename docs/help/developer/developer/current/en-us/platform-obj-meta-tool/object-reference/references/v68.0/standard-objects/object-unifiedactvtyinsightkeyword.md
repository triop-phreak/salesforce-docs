---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 59efb91ba4345ccce137248c52dde27e7c6695746d48fd7c243ba56769c28ac9
title: UnifiedActvtyInsightKeyword
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-unifiedactvtyinsightkeyword.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-unifiedactvtyinsightkeyword.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 11c666d7f70fbc6d4786e70fb3e3e8830cf55a79aafa63d35b538d0663f3935b
products:
  - Salesforce Platform
---
# UnifiedActvtyInsightKeyword

Represents a keyword in a communication that triggered the activity insight.

## Version

Available for reports and dashboards in API version 59.0 and later.

## Supported Calls

`describeSObjects()`, `query()`

**note:** This object is available only for reporting. It isn’t supported for SOQL queries and APIs.

## Special Access Rules

We’re retiring Einstein Activity Capture Activity 360 Reporting. Starting in Summer ’25, this object isn’t available with Einstein Activity Capture unless Activity 360 Reporting was enabled in your org in Spring ’25 or earlier. See Knowledge Article: [Einstein Activity Capture Activity 360 Reporting, Activity Metrics, Activities Dashboard Upcoming Retirement](https://help.salesforce.com/s/articleView?id=004633781&type=1)

## Fields

### InsightId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the activity insight associated with the keyword.

This field is a relationship field.
- **Relationship name:** Insight
- **Relationship type:** relationship
- **Refers to:** [UnifiedActivityInsight](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-unifiedactivityinsight.html)

### Keyword

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Description:** Keyword mentioned in the communication.

### Occurrences

- **Type:** int
- **Properties:** Filter, Nillable, Sort
- **Description:** Number of times the keyword was mentioned in the communication.

