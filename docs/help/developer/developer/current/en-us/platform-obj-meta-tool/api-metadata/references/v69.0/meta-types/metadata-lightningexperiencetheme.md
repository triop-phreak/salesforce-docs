---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6ef2ffbf17cca4a0e43badcc86014599f9f2dd27ce610902b2b3b2be1a0604da
title: LightningExperienceTheme
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-lightningexperiencetheme.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-lightningexperiencetheme.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0738f9d4f82e297d1a64fc38710638818936672815cd752ff87e9f57993041c2
products:
  - Salesforce Platform
---
# LightningExperienceTheme

Represents the details of a custom theme, including the [BrandingSet](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-brandingset.md). Themes enable admins to specify configurable attributes, such as three colors and five images. The colors and some of the images override SLDS token values and influence the generation of `app.css`.

To activate a custom theme with Metadata API, set the `activeThemeField` on the [LightningExperienceSettings](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-lightningexperiencesettings.md) component to the API name of the LightningExperienceTheme.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

LightningExperienceTheme components have the suffix `.lightningExperienceTheme` and are stored in the `lightningExperienceThemes` folder.

## Version

Introduced in API version 42.0.

## Special Access Rules

The LightningExperieceTheme type is available when the S1DesktopAllowed permission is enabled in your org.

## Fields

### defaultBrandingSet

- **Type:** string
- **Required:** Yes
- **Description:** Required. The ID of the [BrandingSet](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-brandingset.md) properties associated with this LightningExperienceTheme.

### description

- **Type:** string
- **Required:** No
- **Description:** The optional description text of this LightningExperienceTheme. Limited to 1000 characters.

### designSystemVersion

- **Type:** LightningDesignSystemVersion (enumeration of type string)
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** Represents the version of Salesforce Lightning Design System (SLDS) on which the theme is built.

If you don’t define a value, the default value is `SLDS_v1`.
- **Possible values:**
  - **SLDS_v1**
  - **SLDS_v2**

### isDarkModeEnabled

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 65.0
- **Description:** Indicates whether individual users can enable dark mode (`true`) or not (`false`) for this LightningExperienceTheme. The default value is `false`. Available for custom SLDS 2 themes in select editions. See [Salesforce Cosmos Theme and SLDS 2 Availability](https://help.salesforce.com/s/articleView?id=xcloud.customize_ui_enhancedlex.htm&type=5).

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The label for this LightningExperienceTheme, which displays in Setup. Limited to 70 characters.

### shouldOverrideLoadingImage

- **Type:** boolean
- **Required:** No
- **Description:** If `true`, the LightningExperienceTheme overrides the splash screen image.

## Declarative Metadata Sample Definition

The following is an example of a LightningExperienceTheme component. See [BrandingSet](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-brandingset.md) for an example of the BrandingSet component.

```
<?xml version="1.0" encoding="UTF-8"?>
<LightningExperienceTheme xmlns="http://soap.sforce.com/2006/04/metadata">
    <defaultBrandingSet>SummerCelebrationBrand</defaultBrandingSet>
    <description>Theme for summer celebration week.</description>
    <masterLabel>Summer Celebration</masterLabel>
    <shouldOverrideLoadingImage>false</shouldOverrideLoadingImage>
</LightningExperienceTheme>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>LEXTHEMINGThemeName</members>
        <name>BrandingSet</name>
    </types>
    <types>
    	<members>Summer Celebration</members>
    	<name>LightningExperienceTheme</name>
    </types>
    <version>42.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

