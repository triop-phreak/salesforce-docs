---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f279aa71c55ff51e728cff9d0a263a50e30faba10e73c248a74c6203daa5ca9c
title: AnalyticsWorkspace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-analyticsworkspace.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-analyticsworkspace.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb9134cc815159d547f3ead7b97b0c1677e93c969ac9f40a647897dfa2660712
products:
  - Salesforce Platform
---

# AnalyticsWorkspace

Represents a Tableau Next workspace.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

AnalyticsWorkspace components have the suffix `.analtyicsWorkspace` and are stored in the `analyticsWorkspaces` folder.

## Version

Introduced in API version 64.0.

## Limits

| Definition | Limit |
| --- | --- |
| The maximum number of AnalyticsWorkspace components in a single deploy operation. | 50 |
| The maximum number of AnalyticsWorkspace components in a single retrieve operation. | 100 |
| The maximum number of AnalyticsWorkspace components across all deploy operations in a 24-hour window. | 100 |
| The maximum number of AnalyticsWorkspace components across all retrieve operations in a 24-hour window. | 200 |

## Fields

### description

- **Type:** string
- **Required:** No
- **Description:** The workspace description.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The name of the workspace.

### workspaceAssetRelationships

- **Type:** [AnalyticsWorkspaceAsset[]](#analyticsworkspaceasset-type)
- **Required:** No
- **Description:** The workspace assets associated with the workspace. A workspace has 1 or more assets.

## AnalyticsWorkspaceAsset Type

Represents a Tableau Next analytics asset.

### Fields

#### asset

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The name of workspace asset

#### assetType

- **Type:** AnalyticsWorkspaceAssetType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

The workspace asset type

Values are:
- **Possible values:**
  - **AnalyticsDashboard** — (Tableau Next Dashboard)
  - **AnalyticsVisualization** — (Tableau Next Visualization)
  - **MktCalculatedInsightObject** — (Data 360 Calculated Insight Object)
  - **MktDataConnection** — (Data 360 Connection)
  - **MktDataLakeObject** — (Data 360 Data Lake Object)
  - **MktDataModelObject** — (Data 360 Data Model Object)
  - **SemanticModel** — (Semantic Model)

#### assetUsageType

- **Type:** AnalyticsWorkspaceAssetUsageType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

The workspace asset usage type.

Values are:
- **Possible values:**
  - **Created**
  - **Referenced**

#### metadataSourceType

- **Type:** AnalyticsWorkspaceAssetMetadataSourceType (enumeration of type string)
- **Required:** No
- **Description:** The workspace asset metadata source type.

Values are:
- **Possible values:**
  - **Promoted**
  - **Reused**

#### workspace

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The workspace the asset belongs to.

## Declarative Metadata Sample Definition

The following is an example of an AnalyticsWorkspace component.

```
<?xml version="1.0" encoding="UTF-8"?>
  <AnalyticsWorkspace xmlns="http://soap.sforce.com/2006/04/metadata">
  <description>An example for Analytics Workspace</description>
  <masterLabel>Analytics Workspace</masterLabel>
  <workspaceAssetRelationships>
  	  <asset>My Test Dashboard</asset>
  	  <assetType>AnalyticsDashboard</assetType>
  	  <assetUsageType>Created</assetUsageType>
  	  <metadataSourceType>Promoted</metadataSourceType>
  	  <workspace>Analytics Workspace</workspace>
  </workspaceAssetRelationships>
</AnalyticsWorkspace>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
  <types>
    <members>*</members>
    <name>AnalyticsWorkspace</name>
  </types>
  <version>64.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

