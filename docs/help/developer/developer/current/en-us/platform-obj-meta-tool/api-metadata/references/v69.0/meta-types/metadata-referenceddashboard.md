---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4403cacc3be43fcb71d5327b07b7a8419a340b9e6870ee446fa944de9f636f8a
title: ReferencedDashboard
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-referenceddashboard.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-referenceddashboard.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ab6b33d2a2d0e4f31cc1cfa8a78373b342a125bf7f1412e0e2f9b5be45b89e6
products:
  - Salesforce Platform
---
# ReferencedDashboard

Represents the ReferencedDashboard object in CRM Analytics. A referenced dashboard stores information about an externally referenced dashboard.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

`ReferencedDashboard` components have the suffix `.refdash` and are stored in the `wave` folder.

## Version

Introduced in API version 57.0.

## Special Access Rules

To view referenced dashboards, you need the Enables Tableau Dashboards in CRM Analytics permission.

## Fields

### application

- **Type:** string
- **Required:** Yes
- **Description:** Required. The internal name of the Analytics app.

### description

- **Type:** string
- **Required:** No
- **Description:** The dashboard description that appears in the user interface.

### embedUrl

- **Type:** string
- **Required:** Yes
- **Description:** Required. The URL to the referenced dashboard.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The dashboard name that appears in the user interface.

### templateAssetSourceName

- **Type:** string
- **Required:** No
- **Description:** Links the dashboard to the template used to create it. Null for assets not created from a template.

### visibility

- **Type:** string
- **Required:** Yes
- **Description:** The visibility of the dashboard. Valid values are: `ALL` and `LIMITED`.

## Declarative Metadata Sample Definition

The following is an example of a WaveDashboard component.

```
<?xml version="1.0" encoding="UTF-8"?>
<ReferencedDashboard xmlns="http://soap.sforce.com/2006/04/metadata" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
    <application>my_app</application>
    <masterLabel>ReferencedDashboard1</masterLabel>
    <description>My Tableau Dashboard</description>
    <embedUrl>https://public.tableau.com/views/Superstore_24/Overview</embedUrl>
    <visibility>ALL</visibility>
</ReferencedDashboard>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

