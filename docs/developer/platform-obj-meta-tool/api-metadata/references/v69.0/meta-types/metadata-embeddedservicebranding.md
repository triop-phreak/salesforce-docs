---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c80e0597338745b64eae4909e058e73eb20363da2de79404fe07d22fd009e925
title: EmbeddedServiceBranding
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-embeddedservicebranding.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-embeddedservicebranding.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 088590361b4f59f83a4a08d0f8b015a17840f19ccda3bf8dedbce8c706f1c642
products:
  - Salesforce Platform
---

# EmbeddedServiceBranding

Represents the branding for each Embedded Service deployment.

This object works only with the legacy chat products. For Messaging for In-app and Web, use the [BrandingSet](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-brandingset.md) object.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

EmbeddedServiceBranding components are stored in the `developer_name.EmbeddedServiceBranding` file in the `EmbeddedServiceBranding` folder.

## Version

Introduced in API version 39.0.

## Fields

### contrastInvertedColor

- **Type:** string
- **Required:** No
- **Description:** Accent branding color used in the embedded component, displayed as a hexadecimal value. Changes made to this field in the API aren’t reflected in the embedded component.

### contrastPrimaryColor

- **Type:** string
- **Required:** No
- **Description:** Accent branding color used in the embedded component, displayed as a hexadecimal value.

### embeddedServiceConfig

- **Type:** string
- **Required:** Yes
- **Description:** Required. The Embedded Service configuration that this branding applies to.

### font

- **Type:** string
- **Required:** No
- **Description:** Font used in the text of the embedded component.

### height

- **Type:** int
- **Required:** No
- **Introduced:** API version 43.0
- **Description:** Height of the embedded component.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the Embedded Service configuration node.

### navBarColor

- **Type:** string
- **Required:** No
- **Description:** Color used for the header in the embedded component, displayed as a hexadecimal value.

### navBarTextColor

- **Type:** string
- **Required:** No
- **Introduced:** API version 49.0
- **Description:** Color used for the text and icons in the header in the embedded component, displayed as a hexadecimal value.

### primaryColor

- **Type:** string
- **Required:** No
- **Description:** Primary branding color used in the embedded component, displayed as a hexadecimal value.

### secondaryColor

- **Type:** string
- **Required:** No
- **Description:** Secondary branding color used in the embedded component, displayed as a hexadecimal value.

### secondaryNavBarColor

- **Type:** string
- **Required:** No
- **Introduced:** API version 49.0
- **Description:** Secondary branding color used for the header in the embedded component, displayed as a hexadecimal value. It applies to the header in the chat feature when it's trying to reconnect because of lost internet connection.

### width

- **Type:** int
- **Required:** No
- **Introduced:** API version 43.0
- **Description:** Width of the embedded component.

## Declarative Metadata Sample Definition

The following is an example of an EmbeddedServiceBranding file.

```
<?xml version="1.0" encoding="UTF-8"?>
<EmbeddedServiceBranding xmlns="http://soap.sforce.com/2006/04/metadata">
    <contrastInvertedColor>#ffffff</contrastInvertedColor>
    <contrastPrimaryColor>#333333</contrastPrimaryColor>
    <embeddedServiceConfig>EswConfig001</embeddedServiceConfig>
    <font>Salesforce Sans</font>
    <height>498</height>
    <masterLabel>EmbeddedServiceBranding_Parent04IRM000000002a_16033cd2c16</masterLabel>
    <navBarColor>#222222</navBarColor>
    <primaryColor>#222222</primaryColor>
    <secondaryColor>#005290</secondaryColor>
    <width>320</width>
</EmbeddedServiceBranding>
```

## Wildcard Support in the Manifest File

This metadata type doesn’t support the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

