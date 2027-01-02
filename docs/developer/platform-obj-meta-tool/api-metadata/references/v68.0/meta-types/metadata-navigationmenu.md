---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a41ada7ec82d1799fc746837b1035c9926db87e74da73c44cf65ca8e507949c5
title: NavigationMenu
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-navigationmenu.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-navigationmenu.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7f5626ef6ab0afbec1f5146857d117294f6b4ed379a765c6681526be2a3a48af
products:
  - Salesforce Platform
---
# NavigationMenu

Represents the navigation menu in an Experience Builder site. A navigation menu consists of items that users can click to go to other parts of the site. This type replaces the NavigationLinkSet subtype on Network. NavigationMenu is available in API version 47.0 and later.

The Help Center and LWR templates (Build Your Own and Microsites) don’t include generic record pages. So if you create an object or global action type menu item that links to a Salesforce object, make sure that you also create the corresponding object pages. If you don't create the associated object pages, end users won't see anything if they click on the menu item.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

NavigationMenu components have the suffix `.navigationMenu` and are stored in the `navigationMenus` folder.

## Version

Introduced in API version 47.0.

## Special Access Rules

The MultipleNavigationMenu permission is required.

## Fields

### container

- **Type:** string
- **Required:** Yes
- **Description:** The name of the navigation menu container.

### containerType

- **Type:** string
- **Required:** Yes
- **Description:** The container type. The options are Network or CommunityTemplateDefinition.

### label

- **Type:** string
- **Required:** Yes
- **Description:** The navigation menu label as it appears in the Experience Builder UI.

### navigationMenuItem

- **Type:** [NavigationMenuItem[]](#navigationmenuitem-type)
- **Required:** No
- **Description:** A list of menu items in a NavigationMenu. Use this object to create, delete, or update menu items in your site’s navigation menu.

## NavigationMenuItem Type

Represents a single menu item in the NavigationLinkSet subtype on Network (API version 37.0 to 46.0) or in the NavigationMenu type (API version 47.0 and later). Use this object to create, delete, or update menu items in your site’s navigation menu.

### Fields

#### defaultListViewId

- **Type:** string
- **Required:** No

#### label

- **Type:** string
- **Required:** Yes
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

#### menuItemBranding

- **Type:** [NavigationMenuItemBranding](#navigationmenuitembranding-type)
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

## NavigationMenuItemBranding Type

Branding for a menu item.

### Fields

#### tileImage

- **Type:** string
- **Required:** No
- **Description:** Name of the ContentAsset to use for the navigation menu item.

## NavigationSubMenu Type

A list of child menu items. Only NavigationMenuItem items of type `MenuLabel` can have items in a NavigationSubMenu. Available in API 39.0 and later.

### Fields

#### navigationMenuItem

- **Type:** [NavigationMenuItem[]](#navigationmenuitem-type)
- **Required:** No
- **Description:** A list of menu items in a NavigationSubMenu. Use `navigationMenuItem` to create, delete, or update child items under a parent heading.

## Declarative Metadata Sample Definition

The following is an example of a NavigationMenu component.

```
<?xml version="1.0" encoding="UTF-8"?>
<NavigationMenu xmlns="http://soap.sforce.com/2006/04/metadata">
    <container>Service</container>
    <containerType>Network</containerType>
    <label>Test Navigation</label>
    <navigationMenuItem>
        <label>Accounts</label>
        <position>1</position>
        <publiclyAvailable>false</publiclyAvailable>
        <target>Account</target>
        <type>SalesforceObject</type>
    </navigationMenuItem>
    <navigationMenuItem>
        <label>External Link</label>
        <menuItemBranding>
            <tileImage>google_image</tileImage> 
        </menuItemBranding>
        <position>2</position>
        <publiclyAvailable>false</publiclyAvailable>
        <target>http://google.com</target>
        <targetPreference>OpenExternalLinkInSameTab</targetPreference>
        <type>ExternalLink</type>
    </navigationMenuItem>
    <navigationMenuItem>
        <label>All Objects</label>
        <position>3</position>
        <publiclyAvailable>false</publiclyAvailable>
        <subMenu>
            <navigationMenuItem>
                <label>Leads</label>
                <position>0</position>
                <publiclyAvailable>false</publiclyAvailable>
                <target>Account</target>
                <type>SalesforceObject</type>
            </navigationMenuItem>
        </subMenu>
        <type>MenuLabel</type>
    </navigationMenuItem>
</NavigationMenu>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
  <types>
    <members>*</members>
    <name>NavigationMenu</name>
  </types>
  <version>47.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

