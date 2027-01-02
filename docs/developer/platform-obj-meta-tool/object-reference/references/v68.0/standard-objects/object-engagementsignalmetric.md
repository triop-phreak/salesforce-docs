---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e07e9f3ea2c9c2a43d4126653a765f1e507aff8e7c2ac69b8edaa54ceed4cf0c
title: EngagementSignalMetric
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-engagementsignalmetric.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-engagementsignalmetric.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3210ae7ec5d9c46054e842d53fb184b5248fb42a88f709b57423692534463c53
products:
  - Salesforce Platform
---
# EngagementSignalMetric

Represents a measurable quantity that’s derived from an engagement signal, such as the sum of revenue or a count of clicks. Use this object to track user engagement for A/B tests, machine learning model training, and attribution configurations.

## Version

Introduced in API version 62.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AggregateFunction

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Defines the type of calculation used on the metric field.

The default value is `Count`.
- **Possible values:**
  - **Avg** — Avg
  - **Count** — Count (default)
  - **Distinct** — Distinct
  - **Select** — Select
  - **Sum** — Sum
- **Default value:** Count

### EngagementSignalId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. Represents the ID of the engagement signal that’s associated with the metric.

This field is a relationship field.
- **Relationship name:** EngagementSignal
- **Relationship type:** masterdetail
- **Refers to:** [EngagementSignal](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-engagementsignal.html)

### EngagementSignalMetricDefId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** EngagementSignalMetricDef
- **Relationship type:** relationship
- **Refers to:** EngagementSignalMetricDef

### FieldId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** Field
- **Relationship type:** relationship
- **Refers to:** MktDataModelField

### IsRemote

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 65.0
- **Description:** Indicates if the engagement signal metric object is owned by a different org in Data 360.

The default value is `false`.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** Required. Text label that identifies the engagement signal metric.

## Usage

These derived metrics serve as the core unit of measurement across the personalization platform. Use them to train machine learning models, measure performance in A/B tests, track outcomes in attribution models, and define custom objectives or compound metrics.

