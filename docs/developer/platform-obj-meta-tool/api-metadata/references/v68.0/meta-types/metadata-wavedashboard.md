---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2edf34636eebcbef9976fc33643bc55624cc7209427c9fbc81ad2f21684eaf7d
title: WaveDashboard
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-wavedashboard.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-wavedashboard.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b1991880be8c1e07b23690b337456f3d9d4b9982763fc08db19ff863aae71408
products:
  - Salesforce Platform
---
# WaveDashboard

Represents the WaveDashboard object in the Analytics application.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

When using Metadata API to work with Analytics dashboards, consider that:

- Modifications to the `.wdash` component are unsupported.
- Modifying or removing conditional formatting from the source org or `.wdash` component doesn’t cause issues while deploying.
- Removing steps from the `.wdash` component causes deployment to the destination org to fail because the source dashboard fails validation.
- If a dashboard is archived (moved to the Recycle Bin), retrieving it doesn't return its metadata. Deploying changes to an archived dashboard fails with an error stating that the dashboard is in the Recycle Bin.

## Parent Type

This type extends [MetadataWithContent](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadatawithcontent.md) and inherits its fields.

## File Suffix and Directory Location

WaveDashboard components have the suffix `.wdash` and are stored in the `wave` folder.

## Version

Introduced in API version 37.0.

## Fields

### application

- **Type:** string
- **Required:** Yes
- **Description:** Required. The internal name of the application.

### dateVersion

- **Type:** int
- **Required:** No
- **Description:** The date version for the dashboard. Only available in v55.0 and above.

### description

- **Type:** string
- **Required:** No
- **Description:** The dashboard description that appears in the user interface.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The dashboard name that appears in the user interface.

### templateAssetSourceName

- **Type:** string
- **Required:** No
- **Description:** Links the dashboard to the template used to create it. Null for assets not created from a template.

## Declarative Metadata Sample Definition

The following is an example of a WaveDashboard component.

```
<?xml version="1.0" encoding="UTF-8"?>
<WaveDashboard xmlns="http://soap.sforce.com/2006/04/metadata" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <content xsi:nil="true"/>
  <application>dev__app</application>
  <masterLabel>Dashboard1</masterLabel>
  <description>somedesc</description>
</WaveDashboard>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

