---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9168e4d1a8593cfe06e698452fdda3c6e520f7ca4f9b338c622e1f6f68b71487
title: CommunityTemplateDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-communitytemplatedefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-communitytemplatedefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 515a5760999f1f512cd54e903756b25d8c5cfeb0bd38b2df9c5762a317484489
products:
  - Salesforce Platform
---

# CommunityTemplateDefinition

Represents the definition of an Experience Builder site template.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

CommunityTemplateDefinition components have the suffix `.communityTemplateDefinition` and are stored in the `communityTemplateDefinitions` folder.

## Version

Introduced in API version 38.0.

## Special Access Rules

This type is available only if Salesforce Digital Experiences is enabled in your org.

## Fields

### baseTemplate

- **Type:** CommunityBaseTemplate (enumeration of type string)
- **Required:** No
- **Description:** Denotes that this CommunityTemplateDefinition was created in API version 41.0 or later. The only valid value is `c`. This field is available in API 41.0 and later.

### bundlesInfo

- **Type:** [CommunityTemplateBundleInfo[]](#communitytemplatebundleinfo-type)
- **Required:** No
- **Description:** The list of preview images and feature highlights of this CommunityTemplateDefinition.

### category

- **Type:** CommunityTemplateCategory (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The optimized use case of this CommunityTemplateDefinition.
- **Possible values:**
  - **Commerce**
  - **IT**
  - **Marketing**
  - **Sales**
  - **Service**

### defaultBrandingSet

- **Type:** string
- **Required:** No
- **Introduced:** API version 40.0
- **Description:** The set of branding properties associated with this CommunityTemplateDefinition, as defined in the Theme panel in Experience Builder. In API version 44.0 and later, this field is read-only and can be implemented in [CommunityThemeDefinition](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-communitythemedefinition.md).

### defaultThemeDefinition

- **Type:** string
- **Required:** Yes
- **Description:** Required. The assigned theme definition for this CommunityTemplateDefinition.

### description

- **Type:** string
- **Required:** No
- **Description:** The optional description text of this CommunityTemplateDefinition.

### enableExtendedCleanUpOnDelete

- **Type:** boolean
- **Required:** No
- **Description:** False by default. Determines if deleting this CommunityTemplateDefinition attempts to delete other directly or indirectly referenced objects automatically, for example, [CommunityThemeDefinition](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-communitythemedefinition.md), [Flexipage](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-flexipage.md), or [StaticResource](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-staticresource.md). Values are true or false.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The label for this CommunityTemplateDefinition, which displays in Setup.

### navigationLinkSet

- **Type:** [NavigationLinkSet[]](./metadata-network.md#navigationlinkset-type)
- **Required:** No
- **Version:** Available in API versions 37.0 to 46.0.
- **Description:** The navigation menu associated with this CommunityTemplateDefinition. A navigation menu consists of items that users can click to go to other parts of the site. In API versions 47.0 and later, use NavigationMenu.

### pageSetting

- **Type:** [CommunityTemplatePageSetting[]](#communitytemplatepagesetting-type)
- **Required:** No
- **Description:** The list of FlexiPage of this CommunityTemplateDefinition.

### publisher

- **Type:** string
- **Required:** No
- **Introduced:** API version 45.0
- **Description:** Defines the name of the publisher as seen in the Change Theme wizard. If no name is provided, the name of the org from which the package was originally exported is used.

## CommunityTemplateBundleInfo Type

### Fields

#### description

- **Type:** string
- **Required:** No
- **Description:** The optional description text of its CommunityTemplateBundleInfo.

#### image

- **Type:** string
- **Required:** No
- **Description:** Required only when the `type` is `PreviewImage`, otherwise this field is optional. A preview image for this CommunityTemplateDefinition.

#### order

- **Type:** int
- **Required:** Yes
- **Description:** Required. An integer specifying the position of this CommunityTemplateBundleInfo relative to others of the same `type` within its CommunityTemplateDefinition. `1` is the first position, `3` is the maximum position for `PreviewImage` type, and `4` is the maximum position for the `Highlight` type.

#### title

- **Type:** string
- **Required:** Yes
- **Description:** Required. The title of this CommunityTemplateBundleInfo to use in code.

#### type

- **Type:** CommunityTemplateBundleInfoType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Stores descriptive information about the template that’s included in the export. The template powers the interface of the Experience Creation Wizard.
- **Possible values:**
  - **Highlight** — This CommunityTemplateBundleInfo is used as a highlighted feature. Up to 4 are supported.
  - **PreviewImage** — This CommunityTemplateBundleInfo is used as a preview image. Up to 3 are supported.

## CommunityTemplatePageSetting Type

### Fields

#### page

- **Type:** string
- **Required:** Yes
- **Description:** Required. The list of FlexiPage of this CommunityTemplateDefinition.

#### themeLayout

- **Type:** string
- **Required:** Yes
- **Introduced:** API version 39.0
- **Description:** Required. The name of the FlexiPage for the theme layout.

## NavigationMenuItem Type

### Fields

#### defaultListViewId

- **Type:** string
- **Required:** No

#### label

- **Type:** string
- **Required:** Yes
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

#### menuItemBranding

- **Type:** [NavigationMenuItemBranding](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-navigationmenu.md#navigationmenuitembranding-type)
- **Required:** No

#### position

- **Type:** int
- **Required:** Yes

#### publiclyAvailable

- **Type:** boolean
- **Required:** No

#### subMenu

- **Type:** [NavigationSubMenu](#navigationsubmenu-type)
- **Required:** No

#### target

- **Type:** string
- **Required:** No

#### targetPreference

- **Type:** string
- **Required:** No

#### type

- **Type:** string
- **Required:** Yes

## NavigationSubMenu Type

A list of child menu items. Only NavigationMenuItem items of type `MenuLabel` can have items in a NavigationSubMenu. Available in API 39.0 and later.

### Fields

#### navigationMenuItem

- **Type:** [NavigationMenuItem[]](#navigationmenuitem-type)
- **Required:** No

## Declarative Metadata Sample Definition

The following is an example of a CommunityTemplateDefinition component.

```
<?xml version="1.0" encoding="UTF-8"?>
<CommunityTemplateDefinition xmlns="http://soap.sforce.com/2006/04/metadata">
    <baseTemplate>c</baseTemplate>
    <bundlesInfo>
        <description>Feature Description</description>
        <order>1</order>
        <title>Feature Heading</title>
        <type>Highlight</type>
    </bundlesInfo>
    <bundlesInfo>
        <image>siteAsset_2dbe594eb6794173af78da264cd6a4a7</image>
        <order>1</order>
        <title>Preview Image</title>
        <type>PreviewImage</type>
    </bundlesInfo>
    <category>Sales</category>
    <defaultThemeDefinition>communityTemplate</defaultThemeDefinition>
    <description>This is an Experience Builder template</description>
    <enableExtendedCleanUpOnDelete>true</enableExtendedCleanUpOnDelete>
    <masterLabel>communityTemplate</masterLabel>
    <navigationLinkSet>
        <navigationMenuItem>
            <label>Topics</label>
            <position>0</position>
            <publiclyAvailable>true</publiclyAvailable>
            <target>ShowMoreTopics</target>
            <type>NavigationalTopic</type>
        </navigationMenuItem>
    </navigationLinkSet>
    <pageSetting>
        <page>communityTemplate_Report_List</page>
        <themeLayout>communityTemplate_themeLayout_Default</themeLayout>
    </pageSetting>
    <pageSetting>
        <page>communityTemplate_Topic_Catalog</page>
        <themeLayout>communityTemplate_themeLayout_Default</themeLayout>
    </pageSetting>
    <pageSetting>
        <page>communityTemplate_Check_Password</page>
        <themeLayout>communityTemplate_themeLayout_Login</themeLayout>
    </pageSetting>
    <pageSetting>
        <page>communityTemplate_Error</page>
        <themeLayout>communityTemplate_themeLayout_Default</themeLayout>
    </pageSetting>
    <pageSetting>
        <page>communityTemplate_User_Settings</page>
        <themeLayout>communityTemplate_themeLayout_Default</themeLayout>
    </pageSetting>
    <pageSetting>
        <page>communityTemplate_Login</page>
        <themeLayout>communityTemplate_themeLayout_Login</themeLayout>
    </pageSetting>
    <pageSetting>
        <page>communityTemplate_Stream_List</page>
        <themeLayout>communityTemplate_themeLayout_Default</themeLayout>
    </pageSetting>
    <pageSetting>
        <page>communityTemplate_Sfdc_Page</page>
        <themeLayout>communityTemplate_themeLayout_Default</themeLayout>
    </pageSetting>
    <pageSetting>
        <page>communityTemplate_Group_Detail</page>
        <themeLayout>communityTemplate_themeLayout_Default</themeLayout>
    </pageSetting>
    <pageSetting>
        <page>communityTemplate_Report_Related_List</page>
        <themeLayout>communityTemplate_themeLayout_Default</themeLayout>
    </pageSetting>
    <pageSetting>
        <page>communityTemplate_Register</page>
        <themeLayout>communityTemplate_themeLayout_Login</themeLayout>
    </pageSetting>
    <pageSetting>
        <page>communityTemplate_User_Profile</page>
        <themeLayout>communityTemplate_themeLayout_Default</themeLayout>
    </pageSetting>
    <pageSetting>
        <page>communityTemplate_Case_Detail</page>
        <themeLayout>communityTemplate_themeLayout_Default</themeLayout>
    </pageSetting>
    <pageSetting>
        <page>communityTemplate_Stream_Related_List</page>
        <themeLayout>communityTemplate_themeLayout_Default</themeLayout>
    </pageSetting>
    <pageSetting>
        <page>communityTemplate_Dashboard_Detail</page>
        <themeLayout>communityTemplate_themeLayout_Default</themeLayout>
    </pageSetting>
    <pageSetting>
        <page>communityTemplate_Group_List</page>
        <themeLayout>communityTemplate_themeLayout_Default</themeLayout>
    </pageSetting>
    <pageSetting>
        <page>communityTemplate_Canvasapp_Page</page>
        <themeLayout>communityTemplate_themeLayout_Default</themeLayout>
    </pageSetting>
    <pageSetting>
        <page>communityTemplate_Login_Error</page>
        <themeLayout>communityTemplate_themeLayout_Login</themeLayout>
    </pageSetting>
    <pageSetting>
        <page>communityTemplate_Create_Record</page>
        <themeLayout>communityTemplate_themeLayout_Default</themeLayout>
    </pageSetting>
    <pageSetting>
        <page>communityTemplate_Group_Related_List</page>
        <themeLayout>communityTemplate_themeLayout_Default</themeLayout>
    </pageSetting>
    <pageSetting>
        <page>communityTemplate_Search</page>
        <themeLayout>communityTemplate_themeLayout_Default</themeLayout>
    </pageSetting>
    <pageSetting>
        <page>communityTemplate_File_Detail</page>
        <themeLayout>communityTemplate_themeLayout_Default</themeLayout>
    </pageSetting>
    <pageSetting>
        <page>communityTemplate_Case_List</page>
        <themeLayout>communityTemplate_themeLayout_Default</themeLayout>
    </pageSetting>
    <pageSetting>
        <page>communityTemplate_User_List</page>
        <themeLayout>communityTemplate_themeLayout_Default</themeLayout>
    </pageSetting>
    <pageSetting>
        <page>communityTemplate_File_List</page>
        <themeLayout>communityTemplate_themeLayout_Default</themeLayout>
    </pageSetting>
    <pageSetting>
        <page>communityTemplate_Question_Detail</page>
        <themeLayout>communityTemplate_themeLayout_Default</themeLayout>
    </pageSetting>
    <pageSetting>
        <page>communityTemplate_Dashboard_List</page>
        <themeLayout>communityTemplate_themeLayout_Default</themeLayout>
    </pageSetting>
    <pageSetting>
        <page>communityTemplate_Related_Record_List</page>
        <themeLayout>communityTemplate_themeLayout_Default</themeLayout>
    </pageSetting>
    <pageSetting>
        <page>communityTemplate_File_Related_List</page>
        <themeLayout>communityTemplate_themeLayout_Default</themeLayout>
    </pageSetting>
    <pageSetting>
        <page>communityTemplate_Record_List</page>
        <themeLayout>communityTemplate_themeLayout_Default</themeLayout>
    </pageSetting>
    <pageSetting>
        <page>communityTemplate_Forgot_Password</page>
        <themeLayout>communityTemplate_themeLayout_Login</themeLayout>
    </pageSetting>
    <pageSetting>
        <page>communityTemplate_Home</page>
        <themeLayout>communityTemplate_themeLayout_Default</themeLayout>
    </pageSetting>
    <pageSetting>
        <page>communityTemplate_Dashboard_Related_List</page>
        <themeLayout>communityTemplate_themeLayout_Default</themeLayout>
    </pageSetting>
    <pageSetting>
        <page>communityTemplate_Account_Management</page>
        <themeLayout>communityTemplate_themeLayout_Default</themeLayout>
    </pageSetting>
    <pageSetting>
        <page>communityTemplate_Case_Related_List</page>
        <themeLayout>communityTemplate_themeLayout_Default</themeLayout>
    </pageSetting>
    <pageSetting>
        <page>communityTemplate_User_Related_List</page>
        <themeLayout>communityTemplate_themeLayout_Default</themeLayout>
    </pageSetting>
    <pageSetting>
        <page>communityTemplate_Stream_Detail</page>
        <themeLayout>communityTemplate_themeLayout_Default</themeLayout>
    </pageSetting>
    <pageSetting>
        <page>communityTemplate_Topic_Detail</page>
        <themeLayout>communityTemplate_themeLayout_Default</themeLayout>
    </pageSetting>
    <pageSetting>
        <page>communityTemplate_Messages</page>
        <themeLayout>communityTemplate_themeLayout_Default</themeLayout>
    </pageSetting>
    <pageSetting>
        <page>communityTemplate_Report_Detail</page>
        <themeLayout>communityTemplate_themeLayout_Default</themeLayout>
    </pageSetting>
    <pageSetting>
        <page>communityTemplate_Record_Detail</page>
        <themeLayout>communityTemplate_themeLayout_Default</themeLayout>
    </pageSetting>
    <pageSetting>
        <page>communityTemplate_Feed_Detail</page>
        <themeLayout>communityTemplate_themeLayout_Default</themeLayout>
    </pageSetting>
    <pageSetting>
        <page>communityTemplate_Contact_Support</page>
        <themeLayout>communityTemplate_themeLayout_Default</themeLayout>
    </pageSetting>
</CommunityTemplateDefinition>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>MyTemplate</members>
        <name>CommunityTemplateDefinition</name>
    </types>
    <version>68.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

