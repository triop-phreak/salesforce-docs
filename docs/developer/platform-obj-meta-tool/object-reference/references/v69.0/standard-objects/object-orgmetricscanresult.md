---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d2ea3c77d81fb282f8e237408863f7d67cb21db9eb024c430fb6c4115a2891eb
title: OrgMetricScanResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-orgmetricscanresult.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orgmetricscanresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f5c98b59f345d5a96bc1f2a87beeb3fc8ec934cc3e26d124723f14a27c20e583
products:
  - Salesforce Platform
---
# OrgMetricScanResult

Represents data or an item associated with a feature’s results in a Salesforce Optimizer evaluation. For example, for the Custom Field Limit feature, an OrgMetricScanResult object represents an object flagged for approaching the custom field limit.

## Version

Introduced in API version 47.0.

## Supported Calls

`create()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `upsert()`

## Special Access Rules
- This object is only available in orgs where Salesforce Optimizer is enabled. Requires the Modify All Data and Customize Application user permissions.

## Fields

### Date

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date associated with an item in a feature’s Optimizer evaluation.

### Flags

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The flags associated with an item in a feature’s Optimizer evaluation.

### ItemStatus

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The recommended action for an item in a feature’s Optimizer evaluation.

The default value is `No Action Required`.
- **Possible values:**
  - **Action Required** — Action Required
  - **Immediate Action Required** — Immediate Action Required
  - **No Action Required** — No Action Required (default)
  - **Not Currently Enabled** — Not Currently Enabled
  - **Review Required** — Review Required
  - **Unable to Analyze** — Unable to Analyze
- **Default value:** No Action Required

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the item in a feature’s Optimizer evaluation, such as an object name.

### Object

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The object ID associated with the item in a feature’s Optimizer evaluation.

For the Release Update feature only, `Object` indicates the release that the update is scheduled for.

### OrgMetricScanSummaryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The feature’s OrgMetricScanSummary ID from the most recent Optimizer run.

This field is a relationship field.
- **Relationship name:** OrgMetricScanSummary
- **Relationship type:** masterdetail
- **Refers to:** [OrgMetricScanSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orgmetricscansummary.html)

### Profile

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The profile ID associated with the item in a feature’s Optimizer evaluation.

### Quantity

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** A quantity associated with the item in a feature’s Optimizer evaluation.

### Type

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The type of item or data in a feature’s Optimizer evaluation.

### Url

- **Type:** url
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The URL associated with the item in a feature’s Optimizer evaluation.

### User

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The user ID or username associated with the item in a feature’s Optimizer evaluation. For the Release Update feature only, `User` indicates the name of the release update that requires review.

