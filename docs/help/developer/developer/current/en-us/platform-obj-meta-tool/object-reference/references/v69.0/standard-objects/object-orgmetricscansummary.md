---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8acb8010e7e727e30fe45b7f7d193e96bd09596596655f13c151377284cce4cb
title: OrgMetricScanSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-orgmetricscansummary.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orgmetricscansummary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 85f6ba73b686a12c761dd246c3ca76334a941c36c986e5c7a0e905a37443cb8e
products:
  - Salesforce Platform
---
# OrgMetricScanSummary

Represents the results summary for a specific feature in a Salesforce Optimizer evaluation.

## Version

Introduced in API version 47.0.

## Supported Calls

`create()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `upsert()`

## Special Access Rules
- This object is only available in orgs where Salesforce Optimizer is enabled. Requires the Modify All Data and Customize Application user permissions.

## Fields

### ErrorMessage

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The message returned if an error occurred during the most recent Optimizer evaluation.

### FeatureLimit

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The numerical limit of a feature.

### ImplementationEffort

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The estimated time needed to complete the recommended actions for the feature.

The default value is ` 30 minutes`.
- **Possible values:**
  - **1 - 2 hours** — 1 - 2 hours — 2 hours`
  - **30 - 60 minutes** — 30 - 60 minutes — 60 minutes`
  - **< 30 minutes** — < 30 minutes
  - **> 2 hours** — > 2 hours
- **Default value:**  30 minutes

### ItemCount

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The number of issues found for the feature. Corresponds to the number of `OrgMetricScanResult` objects generated for the feature in an Optimizer evaluation.

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** A number that identifies the feature’s results summary.

### OrgMetricId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The OrgMetric ID that represents the feature analyzed in the Optimizer evaluation.

This field is a relationship field.
- **Relationship name:** OrgMetric
- **Relationship type:** masterdetail
- **Refers to:** [OrgMetric](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orgmetric.html)

### PercentUsage

- **Type:** percent
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** A percentage associated with a feature.

### ScanDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The time that the report for the Optimizer evaluation was generated.

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The recommended action for the feature.

The default value is `No Action Required`.
- **Possible values:**
  - **Action Required** — Action Required
  - **Immediate Action Required** — Immediate Action Required
  - **No Action Required** — No Action Required (default)
  - **Not Currently Enabled** — Not Currently Enabled
  - **Review Required** — Review Required
  - **Unable to Analyze** — Unable to Analyze
- **Default value:** No Action Required

### Unit

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The unit of measurement used in the feature’s results summary.

