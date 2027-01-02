---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 96af0b55a70715a9c0d030ac5cd94349a9585795847e423d0d7715ea1facf718
title: WaveApplication
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-waveapplication.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-waveapplication.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c57e45d6ba46c7310e202f8acda13464efc395d747fc3b0298d7670b2fba54dc
products:
  - Salesforce Platform
---
# WaveApplication

Represents the Analytics application.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

WaveApplication components have the suffix `.wapp` and are stored in the `wave` folder.

## Version

Introduced in API version 37.0.

## Fields

### assetIcon

- **Type:** string
- **Required:** No
- **Description:** The icon that represents the Analytics application.

### description

- **Type:** string
- **Required:** No
- **Description:** The description that appears in the user interface.

### folder

- **Type:** string
- **Required:** Yes
- **Description:** The internal api name of the folder or application.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** The user interface label name of the folder or application.

### shares

- **Type:** [FolderShare[]](./metadata-foldershare.md)
- **Required:** No
- **Description:** The folder sharing rules. When you install a managed or unlocked package, `shares` entries aren’t applied, and only the installing user keeps access. Deploying with Metadata API applies the `shares` entries.

### templateOrigin

- **Type:** string
- **Required:** No
- **Description:** The internal (unique) name of the template used to create the application. This field is blank if the application wasn’t created from a template.

### templateVersion

- **Type:** string
- **Required:** No
- **Description:** The version assigned to the application template by the template's creator. This field is blank if the application wasn’t created from a template.

## Declarative Metadata Sample Definition

The following is an example of a WaveApplication component.

```
<?xml version="1.0" encoding="UTF-8"?>  
<WaveApplication xmlns="http://soap.sforce.com/2006/04/metadata">
  <assetIcon>/analytics/wave/web/proto/images/app/icons/11.png</assetIcon>
  <description>Application that shows my sales</description>
  <folder>edit</folder>
  <masterLabel>Sales Application</masterLabel>
  <shares>
   <accessLevel>EditAllContents</accessLevel>
   <sharedTo>shareswith@org.ee</sharedTo>
   <sharedToType>User</sharedToType>
  </shares>
</WaveApplication>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

