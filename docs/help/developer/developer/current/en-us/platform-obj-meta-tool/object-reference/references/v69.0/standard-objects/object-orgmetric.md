---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5578f2add29a62dd7c058831f19e6a645d6ff9bb34f68c5751db6968f7d4126a
title: OrgMetric
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-orgmetric.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orgmetric.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1badeecf4ff83bb0cff37c6a67ac6c7e33accabd878f66eb8b90f33e30024874
products:
  - Salesforce Platform
---
# OrgMetric

Represents a feature or metric that Salesforce Optimizer evaluates.

## Version

Introduced in API version 47.0.

## Supported Calls

`create()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is only available in orgs where Salesforce Optimizer is enabled. Requires the Modify All Data and Customize Application user permissions.

## Fields

### Category

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The category of the feature evaluated.

The default value is `Org Limits`.
- **Possible values:**
  - **Custom Code** — Custom Code
  - **Custom Layouts** — Custom Layouts
  - **Fields** — Fields
  - **Improve Org Security** — Improve Org Security
  - **Improve User Experience** — Improve User Experience
  - **Increase User Adoption** — Increase User Adoption
  - **Object Limits** — Object Limits
  - **Org Limits** — Org Limits (default)
  - **Reports And Dashboards** — Reports And Dashboards
  - **Usage** — Usage
  - **User Management** — User Management
  - **Workflow** — Workflow
- **Default value:** Org Limits

### FeatureType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The feature evaluated. For a full list, see [Features Evaluated in Salesforce Optimizer](https://help.salesforce.com/s/articleView?id=xcloud.optimizer_included_features.htm&type=5).

The default value is `Unassigned Page Layouts`.
- **Default value:** Unassigned Page Layouts

### LatestOrgMetricScanSummaryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The feature’s `OrgMetricScanSummaryID` from the most recent Optimizer evaluation.

This field is a relationship field.
- **Relationship name:** LatestOrgMetricScanSummary
- **Relationship type:** relationship
- **Refers to:** [OrgMetricScanSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orgmetricscansummary.html)

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** A unique number that identifies the feature.

