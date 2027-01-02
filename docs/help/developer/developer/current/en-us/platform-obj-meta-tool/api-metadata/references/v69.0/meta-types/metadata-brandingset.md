---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 767e09819b8015c27bda544e2c278de716148b9bb809de08ac59e0b4d209b14c
title: BrandingSet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-brandingset.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-brandingset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 91c454b4281f166baf1765b9259610167aae30f8cbd0369301f29085b12e038f
products:
  - Salesforce Platform
---

# BrandingSet

Represents the definition of a set of branding properties for an Experience Builder site or for your org's Lightning Experience theme.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

BrandingSet components have the suffix `brandingSet` and are stored in the `brandingSets` folder.

## Version

Introduced in API version 40.0.

## Special Access Rules

The BrandingSet type is available when at least one of the following is enabled in your org: Digital Experiences, Surveys, or Lightning Experience. All users, including unauthenticated guest users, can access this type.

## Fields

### brandingSetProperty

- **Type:** [BrandingSetProperty[]](#brandingsetproperty-type)
- **Required:** No
- **Description:** An array containing the name and value of each branding property, such as `TextColor:#333`.

### description

- **Type:** string
- **Required:** No
- **Description:** A description of the set of branding properties.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The user interface name of the set of branding properties.

### type

- **Type:** string
- **Required:** No
- **Description:** The assigned branding set definition for this BrandingSet.

## BrandingSetProperty Type

Represents the definition of a branding property in the Theme panel in Experience Builder or in the Edit Theme page in Setup.

### Fields

#### propertyName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the branding property, such as `TextColor`.

#### propertyValue

- **Type:** string
- **Required:** No
- **Description:** The value of the branding property, such as `#333`.

## Declarative Metadata Sample Definition

The following is an example of a BrandingSet component.

```
<?xml version="1.0" encoding="UTF-8"?>
<BrandingSet xmlns="http://soap.sforce.com/2006/04/metadata">
    <brandingSetProperty>
        <propertyName>TextTransformStyle</propertyName>
        <propertyValue>uppercase</propertyValue>
    </brandingSetProperty>
    <brandingSetProperty>
        <propertyName>DetailTextColor</propertyName>
        <propertyValue>#696969</propertyValue>
    </brandingSetProperty>
    <brandingSetProperty>
        <propertyName>BorderColor</propertyName>
        <propertyValue>#D4D4D4</propertyValue>
    </brandingSetProperty>
    <brandingSetProperty>
        <propertyName>HeaderImage</propertyName>
        <propertyValue></propertyValue>
    </brandingSetProperty>
    <brandingSetProperty>
        <propertyName>HeaderFonts</propertyName>
        <propertyValue>Montserrat</propertyValue>
    </brandingSetProperty>
    <brandingSetProperty>
        <propertyName>CardBackgroundColor</propertyName>
        <propertyValue>rgba(255, 255, 255, 0)</propertyValue>
    </brandingSetProperty>
    <brandingSetProperty>
        <propertyName>LoginBackgroundColor</propertyName>
        <propertyValue>#F4F4F4</propertyValue>
    </brandingSetProperty>
    <brandingSetProperty>
        <propertyName>ActionColor</propertyName>
        <propertyValue>#2574A9</propertyValue>
    </brandingSetProperty>
    <brandingSetProperty>
        <propertyName>_ActionColorTrans</propertyName>
        <propertyValue>rgba(25, 124, 190, 0.9)</propertyValue>
    </brandingSetProperty>
    <brandingSetProperty>
        <propertyName>CompanyLogo</propertyName>
        <propertyValue></propertyValue>
    </brandingSetProperty>
    <brandingSetProperty>
        <propertyName>LoginBackgroundImage</propertyName>
        <propertyValue>../../../../sfsites/picasso/core/external/
            salesforceIdentity/images/background.jpg?v=1</propertyValue>
    </brandingSetProperty>
    <brandingSetProperty>
        <propertyName>_LinkColorDarker</propertyName>
        <propertyValue>#135F90</propertyValue>
    </brandingSetProperty>
    <brandingSetProperty>
        <propertyName>_ActionColorDarker</propertyName>
        <propertyValue>#135F90</propertyValue>
    </brandingSetProperty>
    <brandingSetProperty>
        <propertyName>_HoverColor</propertyName>
        <propertyValue>rgba(25, 124, 190, 0.1)</propertyValue>
    </brandingSetProperty>
    <brandingSetProperty>
        <propertyName>ErrorFontColor</propertyName>
        <propertyValue>#ff9e9e</propertyValue>
    </brandingSetProperty>
    <brandingSetProperty>
        <propertyName>TextColor</propertyName>
        <propertyValue>#333</propertyValue>
    </brandingSetProperty>
    <brandingSetProperty>
        <propertyName>OverlayTextColor</propertyName>
        <propertyValue>#FFFFFF</propertyValue>
    </brandingSetProperty>
    <brandingSetProperty>
        <propertyName>PrimaryFont</propertyName>
        <propertyValue>Lato</propertyValue>
    </brandingSetProperty>
    <brandingSetProperty>
        <propertyName>LinkColor</propertyName>
        <propertyValue>#2574A9</propertyValue>
    </brandingSetProperty>
    <masterLabel>ex</masterLabel>
    <type>napili:branding-napili-merged</type>
</BrandingSet>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>MyBrandingSet</members>
        <name>BrandingSet</name>
    </types>
    <version>40.0</version>
</Package>
```

## Branding Properties for Lightning Experience Themes

Use these properties to describe Lightning Experience themes. Each propertyName is case-sensitive and must use all capital letters. Some properties only apply to either Salesforce Lightning Design System (SLDS) 1 themes or SLDS 2 themes.

| Property | Description |
| --- | --- |
| `ACCENT_COLOR_1` | - **Field Type**: string - **Description**: The primary accent color used to highlight active states of the user interface like navigation, tabs, and hover states. Must be a valid hex color string in the format #54C254. Available only for SLDS 2 themes. Available in API version 64.0 and later. |
| `ACCENT_COLOR_1_DARK_MODE` | - **Field Type**: string - **Description**: The primary accent color used to highlight active states of the user interface like navigation, tabs, and hover states when a user views Salesforce in dark mode. Must be a valid hex string in the format #54C254. Available only for SLDS 2 themes. Available in API version 65.0 and later. |
| `ACCENT_COLOR_2` | - **Field Type**: string - **Description**: A variant of the primary accent color used to highlight active states of the user interface like navigation, tabs, and hover states. Must be a valid hex color string in the format #54C254. Available only for SLDS 2 themes. Available in API version 64.0 and later. |
| `ACCENT_COLOR_2_DARK_MODE` | - **Field Type**: string - **Description**: A variant of the primary accent color used to highlight active states of the user interface like navigation, tabs, and hover states when a user views Salesforce in dark mode. Must be a valid hex string in the format #54C254. Available only for SLDS 2 themes. Available in API version 65.0 and later. |
| `ACCENT_COLOR_3` | - **Field Type**: string - **Description**: A variant of the primary accent color used to highlight active states of the user interface, like navigation, tabs, and hover states. Must be a valid hex color string in the format #54C254. Available only for SLDS 2 themes. Available in API version 64.0 and later. |
| `ACCENT_COLOR_3_DARK_MODE` | - **Field Type**: string - **Description**: A variant of the primary accent color used to highlight active states of the user interface like navigation, tabs, and hover states when a user views Salesforce in dark mode. Must be a valid hex string in the format #54C254. Available only for SLDS 2 themes. Available in API version 65.0 and later. |
| `ACCENT_CONTAINER_CONTENT_COLOR_1` | - **Field Type**: string - **Description**: The primary color used for the icons and text within accent containers. Must be a valid hex color string in the format #54C254. Available only for SLDS 2 themes. Available in API version 65.0 and later. |
| `ACCENT_CONTAINER_CONTENT_COLOR_1_DARK_MODE` | - **Field Type**: string - **Description**: The primary color used for the icons and text within accent containers when a user views Salesforce with dark mode enabled. Must be a valid hex color string in the format #54C254. Available only for SLDS 2 themes. Available in API version 65.0 and later. |
| `ACCENT_CONTAINER_CONTENT_COLOR_2` | - **Field Type**: string - **Description**: A variant of the primary color used for the icons and text within accent containers. Must be a valid hex color string in the format #54C254. Available only for SLDS 2 themes. Available in API version 65.0 and later. |
| `ACCENT_CONTAINER_CONTENT_COLOR_2_DARK_MODE` | - **Field Type**: string - **Description**: A variant of the primary color used for the icons and text within accent containers when a user views Salesforce with dark mode enabled. Must be a valid hex color string in the format #54C254. Available only for SLDS 2 themes. Available in API version 65.0 and later. |
| `ACCENT_CONTAINER_CONTENT_COLOR_3` | - **Field Type**: string - **Description**: A variant of the primary color used for the icons and text within accent containers. Must be a valid hex color string in the format #54C254. Available only for SLDS 2 themes. Available in API version 65.0 and later. |
| `ACCENT_CONTAINER_CONTENT_COLOR_3_DARK_MODE` | - **Field Type**: string - **Description**: A variant of the primary color used for the icons and text within accent containers when a user views Salesforce with dark mode enabled. Must be a valid hex color string in the format #54C254. Available only for SLDS 2 themes. Available in API version 65.0 and later. |
| `BANNER_IMAGE` | - **Field Type**: string - **Description**: The path to the image to display in the background of your org's pages. Use a JPG, PNG, or GIF that's 1800x360 pixels and smaller than 5 MB. Must refer to an [asset file](https://help.salesforce.com/s/articleView?id=experience.admin_files_asset_files.htm&type=5) that already exists within the org. Available only for SLDS 1 themes. |
| `BRAND_COLOR` | - **Field Type**: string - **Description**: The color to display on your nav bar and other important areas of Salesforce. Must be a valid hex color string in the format #54C254. |
| `BRAND_IMAGE` | - **Field Type**: string - **Description**: The path to the image to display as your logo. Use a JPG, PNG, or GIF that’s 600x120 pixels and smaller than 5 MB. Must refer to an [asset file](https://help.salesforce.com/s/articleView?id=experience.admin_files_asset_files.htm&type=5) that already exists within the org. |
| `BRAND_IMAGE_DARK_MODE` | - **Field Type**: string - **Description**: The path to the image to display as your logo when a user views Salesforce in dark mode. Use a JPG, PNG, or GIF that’s 600x120 pixels and smaller than 5 MB. Must refer to an [asset file](https://help.salesforce.com/s/articleView?id=experience.admin_files_asset_files.htm&type=5) that already exists within the org. Available only for SLDS 2 themes. Available in API version 65.0 and later. |
| `CONTAINER_ACCENT_COLOR_1` | - **Field Type**: string - **Description**: The primary color used for the background of branded component containers like the brand button. Container accent colors are also used for hover states for branded component containers. Must be a valid hex color string in the format #54C254. Available only for SLDS 2 themes. Available in API version 64.0 and later. |
| `CONTAINER_ACCENT_COLOR_1_DARK_MODE` | - **Field Type**: string - **Description**: The primary color used for the background of branded component containers like the brand button when a user views Salesforce in dark mode. Container accent colors are also used for hover states for branded component containers. Must be a valid hex color string in the format #54C254. Available only for SLDS 2 themes. Available in API version 65.0 and later. |
| `CONTAINER_ACCENT_COLOR_2` | - **Field Type**: string - **Description**: A variant of the primary color used for the background of branded component containers. Container accent colors are also used for hover states for branded component containers. Must be a valid hex color string in the format #54C254. Available only for SLDS 2 themes. Available in API version 64.0 and later. |
| `CONTAINER_ACCENT_COLOR_2_DARK_MODE` | - **Field Type**: string - **Description**: A variant of the primary color used for the background of branded component containers when a user views Salesforce in dark mode. Container accent colors are also used for hover states for branded component containers. Must be a valid hex color string in the format #54C254. Available only for SLDS 2 themes. Available in API version 65.0 and later. |
| `CONTAINER_ACCENT_COLOR_3` | - **Field Type**: string - **Description**: A variant of the primary color used for the background of branded component containers. Container accent colors are also used for hover states for branded component containers. Must be a valid hex color string in the format #54C254. Available only for SLDS 2 themes. Available in API version 64.0 and later. |
| `CONTAINER_ACCENT_COLOR_3_DARK_MODE` | - **Field Type**: string - **Description**: A variant of the primary color used for the background of branded component containers when a user views Salesforce in dark mode. Container accent colors are also used for hover states for branded component containers. Must be a valid hex color string in the format #54C254. Available only for SLDS 2 themes. Available in API version 65.0 and later. |
| `GROUP_IMAGE` | - **Field Type**: string - **Description**: The default group avatar image. Use a JPG, PNG, or GIF that's 200x200 pixels and smaller than 5 MB. Group owners can change their avatar image. Must refer to an [asset file](https://help.salesforce.com/s/articleView?id=experience.admin_files_asset_files.htm&type=5) that already exists within the org. |
| `GROUPS_BANNER_IMAGE` | - **Field Type**: string - **Description**: The default banner image for group pages. Use a JPG, PNG, or GIF that’s 1800x360 pixels and smaller than 5 MB. Group owners can change their banner image. Must refer to an [asset file](https://help.salesforce.com/s/articleView?id=experience.admin_files_asset_files.htm&type=5) that already exists within the org. |
| `HEADER_BACKGROUND_COLOR` | - **Field Type**: string - **Description**: The color to display at the top of your org pages. Your logo, global search, and global actions appear on top of the global header background. Must be a valid hex color string in the format #54C254. Available only for SLDS 1 themes. |
| `LINK_AS_BACKGROUND` | - **Field Type**: boolean - **Description**: Indicates whether you want links in your org to use your selected brand color (`true`) or not (`false`). The default value is `true`. Available only for SLDS 1 themes. |
| `OVERRIDE_A11Y_COLOR` | - **Field Type**: string - **Description**: When you select a value for `BRAND_COLOR`, a color palette that complements your brand color and is WCAG 2.0 compliant is automatically generated. In places where your selected brand color isn’t accessible, an accessible color is used instead. If you provide a value for `OVERRIDE_A11Y_COLOR`, your value is used in the instances described in place of an automatically generated color. Overriding the accessible brand color only updates the first tile in your brand-based color palette, which affects colors like links and buttons. Overriding the accessibility brand color can make text harder to read. Must be a valid hex color string in the format #54C254. Available only for SLDS 1 themes. |
| `OVERRIDE_LOADING_PAGE` | - **Field Type**: boolean - **Description**: Indicates whether your provided brand logo displays while a Lighting Experience page loads or refreshes (`true`) or not (`false`). The default value is `false`. |
| `PAGE_BACKGROUND_COLOR` | - **Field Type**: string - **Description**: The color used for page backgrounds. Must be a valid hex color string in the format #54C254. Available only for SLDS 1 themes. |
| `PROFILE_BANNER_IMAGE` | - **Field Type**: string - **Description**: The default banner image for user profiles. Use a JPG, PNG, or GIF that's 1800x360 pixels and smaller than 5 MB. Users can change their profile banner image. Must refer to an [asset file](https://help.salesforce.com/s/articleView?id=experience.admin_files_asset_files.htm&type=5) that already exists within the org. |
| `USER_IMAGE` | - **Field Type**: string - **Description**: The default avatar image for user profiles. Use a JPG, PNG, or GIF that's 200x200 pixels and smaller than 5 MB. Users can change their profile avatar image. Must refer to an [asset file](https://help.salesforce.com/s/articleView?id=experience.admin_files_asset_files.htm&type=5) that already exists within the org. |

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

