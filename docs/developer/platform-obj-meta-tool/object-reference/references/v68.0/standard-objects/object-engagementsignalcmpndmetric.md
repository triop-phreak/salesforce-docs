---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5dde6db1b04d942f249a427e9253ef39819e170a6e919a8027905648e6195368
title: EngagementSignalCmpndMetric
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-engagementsignalcmpndmetric.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-engagementsignalcmpndmetric.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: db03da35cff9243ecfffbe5f37c5b368048e57aec31b6aac8875bc96cecdf6a9
products:
  - Salesforce Platform
---
# EngagementSignalCmpndMetric

Represents a rate metric that measures the ratio between two engagement signal metrics, such as product orders and product views to calculate a conversion rate, or email clicks and email opens to determine a click-through rate. Use this object to create complex measurements for A/B testing and web experimentation.

## Version

Introduced in API version 62.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### CompoundMetricFormula

- **Type:** string
- **Properties:** Filter, Group, idLookup, Nillable, Sort
- **Description:** A read-only formula field that concatenates the three core components of a Compound Metric—the primary metric, the operator, and the secondary metric—into a single string. This field is unique within your Salesforce org.

This field is a calculated field.

### DenomEngmtSignalMetricId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Points to the `EngagementSignalMetric` record that serves as the denominator of the compound metric.

This field is a relationship field.
- **Relationship name:** DenomEngmtSignalMetric
- **Relationship type:** relationship
- **Refers to:** [EngagementSignalMetric](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-engagementsignalmetric.html)

### EngagementSignalCmpndMetricDefId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** EngagementSignalCmpndMetricDef
- **Relationship type:** relationship
- **Refers to:** EngagementSignalCmpndMetricDef

### IsRemote

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 65.0
- **Description:** Indicates if the engagement signal compound metric object is owned by a different org in Data 360.

The default value is `false`.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** Required. Text label that identifies the engagement signal compound metric.

### NumerEngmtSignalMetricId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Points to the `EngagementSignalMetric` record that serves as the numerator of the compound metric.

This field is a relationship field.
- **Relationship name:** NumerEngmtSignalMetric
- **Relationship type:** relationship
- **Refers to:** [EngagementSignalMetric](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-engagementsignalmetric.html)

### Operator

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Represents the mathematical operation that combines the numerator and denominator metrics in the compound metric formula.

The default value is `Ratio`.
- **Possible values:**
  - **Ratio** — Ratio (default)
- **Default value:** Ratio

## Usage

Use this object to create rate metrics for A/B testing and web experimentation. To measure the effectiveness of personalization experiences, divide the numerator metric by the denominator metric. These metrics help you make data-driven decisions to compare content performance. This object is used for measurement and isn’t used for machine learning model training.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [EngagementSignalCmpndMetricShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

