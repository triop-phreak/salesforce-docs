---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2f204f6fbd2acfb3cc2f8d313492dfe2217c4a7be9b7a98527c8deb93b3956af
title: WaveLens
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-wavelens.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-wavelens.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d4dc2473f85da9930f15c930b5c1c13036c791e81444c4a4771c56fde4dc040c
products:
  - Salesforce Platform
---
# WaveLens

Represents the WaveLens object in the Analytics application.

This type extends to [MetadataWithContent](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadatawithcontent.md) metadata type and inherits its `content` and `fullName` fields.

When using Metadata API to work with Analytics lenses, consider that:

- If a lens is archived (moved to the Recycle Bin), retrieving it doesn't return its metadata. Deploying changes to an archived lens fails with an error stating that the lens is in the Recycle Bin.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [MetadataWithContent](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadatawithcontent.md) and inherits its fields.

## File Suffix and Directory Location

WaveLens components have the suffix `.wlens` and are stored in the `wave` folder.

## Version

Introduced in API version 37.0.

## Fields

### application

- **Type:** string
- **Required:** Yes
- **Description:** Required. The internal name of the application.

### datasets

- **Type:** string[]
- **Required:** No
- **Description:** A reference to the dataset used to create this lens.

### dateVersion

- **Type:** int
- **Required:** No
- **Description:** The date version used for this lens.

### description

- **Type:** string
- **Required:** No
- **Description:** The dashboard description that appears in the user interface.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The user interface label name of the dashboard.

### templateAssetSourceName

- **Type:** string
- **Required:** No
- **Description:** Links the lens to the template used to create it. Null for assets not created from a template.

### visualizationType

- **Type:** string (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The visualization type to be used for this lens.
- **Possible values:**
  - **calheatmap** — Calendar heat map
  - **comparisontable** — Comparison table
  - **heatmap** — Heat map
  - **hbar** — Horizontal bar
  - **hbarhdot** — Horizontal dot plot
  - **matrix** — Matrix
  - **parallelcoords** — Parallel coordinates
  - **pie** — Donut
  - **pivottable** — Pivot table
  - **scatter** — Scatter plot
  - **stackhbar** — Stacked horizontal bar
  - **stackvbar** — Stacked vertical bar
  - **time** — Time line
  - **valuestable** — Values table
  - **vbar** — Vertical bar
  - **vdot** — Vertical dot plot

## Declarative Metadata Sample Definition

The following is an example of a WaveLens component.

```
<?xml version="1.0" encoding="UTF-8"?>
<WaveLens xmlns="http://soap.sforce.com/2006/04/metadata" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <content xsi:nil="true"/>
  <application>dev__app</application>
  <datasets>dev__abc</datasets>
  <masterLabel>lens1</masterLabel>
  <description>lens in shared app</description>
  <visualizationType>hbar</visualizationType>
</WaveLens>  
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

