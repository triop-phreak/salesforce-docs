---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 619b0641cf5d0ab534a4ba9e491e2ae462170f3daa7dba7ab7494dba46526e56
title: CommunityThemeDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-communitythemedefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-communitythemedefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3bf72d857f7b99b76c06da32a3303ce623f519eaa40e1f10670a54a348595688
products:
  - Salesforce Platform
---

# CommunityThemeDefinition

Represents the definition of a theme for an Experience Builder site.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

CommunityThemeDefinition components have the suffix `.communityThemeDefinition` and are stored in the `communityThemeDefinitions` folder.

## Version

Introduced in API version 38.0.

## Special Access Rules

This type is available only if Salesforce Digital Experiences is enabled in your org.

## Fields

### bundlesInfo

- **Type:** [CommunityThemeBundleInfo[]](#communitythemebundleinfo-type)
- **Required:** No
- **Introduced:** API version 44.0
- **Description:** If specified, at least one preview image and one highlight are required. Up to 3 preview images and 4 highlights are supported.

### customThemeLayoutType

- **Type:** [CommunityCustomThemeLayoutType[]](#communitycustomthemelayouttype-type)
- **Required:** No
- **Description:** The list of custom theme layout types available to the theme layout.

### defaultBrandingSet

- **Type:** string
- **Required:** No
- **Introduced:** API version 44.0
- **Description:** The set of branding properties associated with this CommunityThemeDefinition, as defined in the Theme panel in Experience Builder.

### description

- **Type:** string
- **Required:** No
- **Description:** The optional description text of this CommunityThemeDefinition.

### enableExtendedCleanUpOnDelete

- **Type:** boolean
- **Required:** No
- **Description:** False by default. Determines if deleting this CommunityThemeDefinition attempts to delete other directly or indirectly referenced objects automatically, for example, FlexiPage. Values are true or false.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The label for this CommunityThemeDefinition, which displays in Setup.

### publisher

- **Type:** string
- **Required:** No
- **Introduced:** API version 45.0
- **Description:** Defines the name of the publisher as seen in the wizard for creating Experience Builder sites. If no name is provided, the name of the org from which the package was originally exported is used.

### themeRouteOverride

- **Type:** [CommunityThemeRouteOverride[]](#communitythemerouteoverride-type)
- **Required:** No
- **Introduced:** API version 44.0
- **Description:** List of theme layout type overrides for flexipages (currently only for home).

### themeSetting

- **Type:** [CommunityThemeSetting[]](#communitythemesetting-type)
- **Required:** No
- **Description:** Required. The list of settings for this CommunityThemeDefinition.

## CommunityCustomThemeLayoutType Type

### Fields

#### description

- **Type:** string
- **Required:** No
- **Description:** The description of the custom theme layout type.

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the custom theme layout type. The values `Inner`, `Home`, and `Login` are reserved.

## CommunityThemeBundleInfo Type

### Parent Type

This type extends [CommunityTemplateBundleInfo](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-communitytemplatedefinition.md#communitytemplatebundleinfo-type) and inherits its fields.

### Fields

#### description

- **Type:** string
- **Required:** No
- **Description:** The optional description text of its CommunityThemeBundleInfo.

#### image

- **Type:** string
- **Required:** No
- **Description:** Required only when the `type` is `PreviewImage`, otherwise this field is optional. A preview image for this CommunityThemeDefinition.

#### order

- **Type:** int
- **Required:** Yes
- **Description:** Required. An integer specifying the position of this CommunityThemeBundleInfo relative to others of the same `type` within its CommunityThemeDefinition. `1` is the first position, `3` is the maximum position for `PreviewImage` type, and `4` is the maximum position for the `Highlight` type.

#### title

- **Type:** string
- **Required:** Yes
- **Description:** Required. The title of this CommunityThemeBundleInfo to use in code.

#### type

- **Type:** CommunityTemplateBundleInfoType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Stores descriptive information about the theme that is included in the export.
- **Possible values:**
  - **Highlight** — This CommunityThemeBundleInfo is used as a highlighted feature. Up to 4 are supported.
  - **PreviewImage** — This CommunityThemeBundleInfo is used as a preview image. Up to 3 are supported.

## CommunityThemeRouteOverride Type

### Fields

#### customThemeLayoutType

- **Type:** string
- **Required:** No
- **Description:** Required when `themeLayoutType` isn’t specified. Provides the custom theme layout type associated with the theme layout. This field and `themeLayoutType` are mutually exclusive; you can’t specify both.

#### pageAttributes

- **Type:** string
- **Required:** Yes
- **Description:** Required. Specifies the attributes of the site page for which the default theme layout type is overridden. The only valid value is `{"PageName":"Home"}`.

#### pageType

- **Type:** string
- **Required:** Yes
- **Description:** Required. Specifies the type of the site page for which the default theme layout type is overridden. The only valid value is `comm__standardPage`.

#### themeLayoutType

- **Type:** CommunityThemeLayoutType (enumeration of type string)
- **Required:** No
- **Description:** Required if `customThemeLayoutType` isn’t specified. Provides the default theme layout type associated with the theme layout. Valid values are `Inner`, `Home`, or `Login`. This field and `customThemeLayoutType` are mutually exclusive; you can’t specify both.

## CommunityThemeSetting Type

### Fields

#### customThemeLayoutType

- **Type:** string
- **Required:** No
- **Description:** Required when `themeLayoutType` isn’t specified. The custom theme layout type associated with the theme layout. This field and `themeLayoutType` are mutually exclusive; you can’t specify both.

#### themeLayout

- **Type:** string
- **Required:** Yes
- **Description:** Required. The configuration and layout for this theme.

#### themeLayoutType

- **Type:** CommunityThemeLayoutType (enumeration of type string)
- **Required:** No
- **Description:** Required when `customThemeLayoutType` isn’t specified. The default theme layout type associated with the theme layout. Valid values are `Inner`, `Home`, or `Login`. This field and `customThemeLayoutType` are mutually exclusive; you can’t specify both.

## Declarative Metadata Sample Definition

The following is an example of a CommunityThemeDefinition component.

```
<?xml version="1.0" encoding="UTF-8"?>
<CommunityThemeDefinition xmlns="http://soap.sforce.com/2006/04/metadata">
    <bundlesInfo>
        <description>Batman Feature1 description</description>
        <order>1</order>
        <title>Batman Feature1</title>
        <type>Highlight</type>
    </bundlesInfo>
    <bundlesInfo>
        <image>siteAsset_d90e2d5ce4cf4d8899e233c051091246</image>
        <order>1</order>
        <title>siteAsset_d90e2d5ce4cf4d8899e233c051091246</title>
        <type>PreviewImage</type>
    </bundlesInfo>
    <defaultBrandingSet>Batman</defaultBrandingSet>
    <description>Batman theme</description>
    <enableExtendedCleanUpOnDelete>true</enableExtendedCleanUpOnDelete>
    <masterLabel>Batman</masterLabel>
    <themeRouteOverride>
        <pageAttributes>{&quot;PageName&quot;:&quot;Home&quot;}</pageAttributes>
        <pageType>comm__standardPage</pageType>
        <themeLayoutType>Home</themeLayoutType>
    </themeRouteOverride>
    <themeSetting>
        <themeLayout>Batman_themeLayout_Login</themeLayout>
        <themeLayoutType>Login</themeLayoutType>
    </themeSetting>
    <themeSetting>
        <themeLayout>Batman_themeLayout_Home</themeLayout>
        <themeLayoutType>Home</themeLayoutType>
    </themeSetting>
    <themeSetting>
        <themeLayout>Batman_themeLayout_Default</themeLayout>
        <themeLayoutType>Inner</themeLayoutType>
    </themeSetting>
</CommunityThemeDefinition>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>Batman</members>
        <name>BrandingSet</name>
    </types>
    <types>
        <members>Batman</members>
        <name>CommunityThemeDefinition</name>
    </types>
    <types>
        <members>Batman_themeLayout_Default</members>
        <members>Batman_themeLayout_Home</members>
        <members>Batman_themeLayout_Login</members>
        <name>FlexiPage</name>
    </types>
    <types>
        <members>siteAsset_d90e2d5ce4cf4d8899e233c051091246</members>
        <name>StaticResource</name>
    </types>
    <version>68.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

