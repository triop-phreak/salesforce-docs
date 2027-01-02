---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a06c3315dfca9a5dc32471fb1e0f840673413be85b230c29f60b2ec13522dc30
title: WaveComponent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-wavecomponent.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-wavecomponent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c50261b0a9e6f41ee8e48b77e4e90ab758dd6970db47e2f669aee021228e71e
products:
  - Salesforce Platform
---
# WaveComponent

Represents the WaveComponent object in the Analytics application.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

When using Metadata API to work with Analytics components, consider that:

- Modifications to the `.wcomp` component are unsupported.

## Parent Type

This type extends [WaveDashboard](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-wavedashboard.md) and inherits its fields.

## File Suffix and Directory Location

WaveComponent components have the suffix `.wcomp` and are stored in the `wave` folder.

## Version

Introduced in API version 51.0.

## Fields

### application

- **Type:** string
- **Required:** Yes
- **Description:** Required. The internal name of the application.

### description

- **Type:** string
- **Required:** No
- **Description:** The component description that appears in the user interface.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The component name that appears in the user interface.

### templateAssetSourceName

- **Type:** string
- **Required:** No
- **Description:** Links the component to the template used to create it. Null for assets not created from a template.

## Declarative Metadata Sample Definition

The following is an example of a WaveComponent component.

```
<?xml version="1.0" encoding="UTF-8"?>
<WaveComponent xmlns="http://soap.sforce.com/2006/04/metadata" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
    <content xsi:nil="true"/>
    <application>dev__app</application>
    <masterLabel>Component1</masterLabel>
    <description>Component description</description>
</WaveComponent>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

