---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9829f9726c361749dcdcaa7177909a8f990bfe92b08d0e355f275046599555b8
title: AnalyticsWorkspaceAsset
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-analyticsworkspaceasset.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-analyticsworkspaceasset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2adaeddcb281382e4fdf86e7d936103db16bcee6dfc5aa8b04d8aafc47c0e326
products:
  - Salesforce Platform
---

# AnalyticsWorkspaceAsset

Represents a Tableau Next asset in a workspace.

## Version

Introduced in API version 62.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- To access this object, you must have Tableau Next enabled in your org and a Tableau Next permission set.

## Fields

### ActivePromotionRequestId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the active promotion request for the workspace asset.

This field is a relationship field.
- **Relationship name:** ActivePromotionRequest
- **Relationship type:** relationship
- **Refers to:** [DataAssetPromotionRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-dataassetpromotionrequest.html)

### AnalyticsWorkspaceId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the Tableau Next workspace the asset is associated with.

This field is a relationship field.
- **Relationship name:** AnalyticsWorkspace
- **Relationship type:** masterdetail
- **Refers to:** [AnalyticsWorkspace](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-analyticsworkspace.html)

### AssetId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the asset.

This field is a polymorphic relationship field.
- **Relationship name:** Asset
- **Relationship type:** polymorphic
- **Refers to:** [AnalyticsDashboard](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-analyticsdashboard.html), [AnalyticsVisualization](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-analyticsvisualization.html), SemanticModel, MktDataModelObject, MktCalculatedInsightObject, MktDataLakeObject, MktDataConnection, MktDataTransformSetup

### AssetType

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The type of asset.
- **Possible values:**
  - **AnalyticsDashboard** — AnalyticsDashboard — Analytics Dashboard
  - **AnalyticsVisualization** — AnalyticsVisualization — Analytics Visualization
  - **MktCalculatedInsightObject** — MktCalculatedInsightObject — Calculated Insight Object
  - **MktDataConnection** — MktDataConnection — Data Cloud Connection
  - **MktDataLakeObject** — MktDataLakeObject — Data Lake Object
  - **MktDataModelObject** — MktDataModelObject — Data Model Object
  - **SemanticModel** — SemanticModel — Semantic Model

### AssetUsageType

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The type of usage for the asset.
- **Possible values:**
  - **Created** — Created
  - **Referenced** — Referenced

### HistoricalPromotionStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The historical promotion status for the asset.
- **Possible values:**
  - **pending** — pending
  - **promoted** — promoted
  - **unpromoted** — unpromoted

### MetadataSourceType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 65.0
- **Description:** The source type of the asset metadata.
- **Possible values:**
  - **Promoted** — Promoted
  - **Reused** — Reused

### SourceOrgId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 65.0
- **Relationship name:** SourceOrg
- **Relationship type:** relationship
- **Refers to:** [Organization](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-organization.html)

