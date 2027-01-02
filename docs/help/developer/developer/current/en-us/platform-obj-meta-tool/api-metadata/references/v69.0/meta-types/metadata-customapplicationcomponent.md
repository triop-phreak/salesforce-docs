---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c005c9c55bbfefc403cda547ada3cb182f82f662a59a9b419e6b3e17eb7e6382
title: CustomApplicationComponent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-customapplicationcomponent.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-customapplicationcomponent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 17a32d4a1a627004bf9c9152352573c41957ec9ccc1d8d90cfef0b7aed991cae
products:
  - Salesforce Platform
---

# CustomApplicationComponent

Represents a custom console component (Visualforce page) assigned to a CustomApplication that is marked as a Salesforce console. Custom console components extend the capabilities of Salesforce console apps. See Customize a Console with Custom Components in Salesforce Classic in Salesforce Help.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

Custom application components have the suffix `.customApplicationComponent` and are stored in the `customApplicationComponents` folder.

## Version

Custom applications are available in API version 25.0 and later.

## Fields

### buttonIconUrl

- **Type:** string
- **Required:** No
- **Description:** The address of a page that hosts an icon for the button.

### buttonStyle

- **Type:** string
- **Required:** No
- **Description:** The inline style used to define how the button looks.

### buttonText

- **Type:** string
- **Required:** No
- **Description:** The label on the button used to launch the custom console component.

### buttonWidth

- **Type:** int
- **Required:** No
- **Description:** The pixel width of the button displayed in the Salesforce console.

### height

- **Type:** int
- **Required:** No
- **Description:** The pixel height of the window used to display the custom console component.

### isHeightFixed

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether users can change the custom console component height (`false`) or not (`true`).

### isHidden

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether the custom console component is hidden from users (`true`) or not (`false`).

### isWidthFixed

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether users can change the component width (`false`) or not (`true`).

### visualforcePage

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name of the Visualforce page that represents the custom console component.

### width

- **Type:** int
- **Required:** No
- **Description:** The pixel width of the window used to display the custom console component.

## Declarative Metadata Sample Definition

The following is the definition of a custom application component:

```
<?xml version="1.0" encoding="UTF-8"?>
<CustomApplicationComponent xmlns="http://soap.sforce.com/2006/04/metadata">
    <buttonIconUrl>https://salesforce.com</buttonIconUrl>
    <buttonStyle>buttonStyleCSS</buttonStyle>
    <buttonText>buttonText</buttonText>
    <buttonWidth>200</buttonWidth>
    <height>200</height>
    <isHeightFixed>false</isHeightFixed>
    <isHidden>false</isHidden>
    <isWidthFixed>false</isWidthFixed>
    <visualforcePage>MyVisualforcePage</visualforcePage>
    <width>50</width>
</CustomApplicationComponent>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

