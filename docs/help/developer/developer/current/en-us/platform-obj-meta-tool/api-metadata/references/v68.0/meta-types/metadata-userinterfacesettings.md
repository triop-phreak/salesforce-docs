---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 45d0a14a4761644d6fe8b17eb8514ea3d6a5eee8a9725f0dbda30e4177534b60
title: UserInterfaceSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-userinterfacesettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-userinterfacesettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3290abd0bd5c139ca0c1ca6ec659cc727545237e173bd71917ca47250478d56d
products:
  - Salesforce Platform
---
# UserInterfaceSettings

Represents the settings that modify the behavior of the org’s user interface.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Manifest Access

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## File Suffix and Directory Location

A UserInterfaceSettings component file has the suffix `.settings` and is stored in the `settings` directory. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

Introduced in API version 46.0.

## Fields

### alternateAlohaListView

- **Type:** boolean
- **Required:** No

### dynamicMruActionsOff

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 52.0
- **Description:** Indicates whether users can create custom actions for their Recently Viewed lists (`true`) or not (`false`). The default is `true`. Applies to Lightning Experience only.

### enableAsyncRelatedLists

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates whether related lists are loaded asynchronously (`true`) or not (`false`). The default is `false`. Salesforce Classic only.

### enableClickjackUserPageHeaderless

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether a Visualforce page that hides the standard header has clickjack protections (`true`) or not (`false`). The default is `true`. This setting applies to all of your Visualforce pages.

### enableCollapsibleSections

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether users are allowed to collapse or expand sections in record details by using the arrow icon next to the section heading. The default is `true`.

### enableCollapsibleSideBar

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether users are allowed to show or hide the sidebar on every page that normally includes it (`true`) or not (`false`). The default is `false`. Applies to Salesforce Classic only.

### enableCustomeSideBarOnAllPages

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether custom sidebar components are available on all pages for all org users (`true`) or not (`false`). The default is `false`. Applies to Salesforce Classic only.

### enableCustomObjectTruncate

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates whether users with Customize Application permission can truncate custom objects (`true`) or not (`false`). When you truncate an object, you delete the object’s associated records permanently, while preserving the empty object and its metadata. The default is `false`.

### enableDeleteFieldHistory

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates whether users can delete field history and field history archive records (`true`) or not (`false`). The default is `false`.

### enableEinsteinCopilotSetupCompleted

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 66.0
- **Description:** Indicates whether the Agentforce setup is complete (`true`) or not (`false`). The default is `false`.

### enableExternalObjectAsyncRelatedLists

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** Indicates whether related lists of external objects are loaded asynchronously ( `true`) or not (`false`). The default is `true`. Salesforce Classic only.

### enableHoverDetails

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether an interactive overlay containing record details is displayed (`true`) or not (`false`). The default is `true`.

**note:** To view hover details for a record, users need the appropriate sharing access and field-level security access for the fields in the mini page layout.

### enableInlineEdit

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether users are allowed to edit field values on a record’s detail page (`true`) or not (`false`). The default is `true`.

### enableLightningVerticalNav

- **Type:** boolean
- **Required:** No

### enableNewPageLayoutEditor

- **Type:** boolean
- **Required:** No

### enablePersonalCanvas

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether users can install and use personal canvas apps `(true)` or not `(false)`. The default is `true`. This setting applies to all of your Visualforce pages.

### enablePrintableListViews

- **Type:** boolean
- **Required:** No

### enableProfileCustomTabsets

- **Type:** boolean
- **Required:** No

### enableQuickCreate

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether an area displays on a tab home page (corresponds to the **Show Quick Create** setting), allowing users to create a record quickly with minimal information (`true`) or not (`false`). The Quick Create area displays by default on the tab home pages for leads, accounts, contacts, and opportunities. You can control whether the Quick Create area is displayed on all relevant tab home pages.

### enableQuickSetupPanel

- **Type:** boolean
- **Required:** No

### enableRelatedListHovers

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 50.0
- **Description:** Indicates whether related list hover links display at the top of record detail pages and custom object detail pages in Setup (`true`) or not (`false`). Users can hover over a related list link to display the list and its number of records in an interactive overlay. Users quickly view and manage the related list items from the overlay. Users can also click a related list hover link to jump to the related list without having to scroll down the page. The default is `true`.

### enableSldsV2DarkModeInCosmos

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 65.0
- **Description:** Indicates whether individual users can enable dark mode (`true`) or not (`false`) for the Salesforce Cosmos theme. The default value is `false`. Available for SLDS 2 themes in select editions. See [Salesforce Cosmos Theme and SLDS 2 Availability](https://help.salesforce.com/s/articleView?id=xcloud.customize_ui_enhancedlex.htm&type=5).

### enableSldsV2PearlTheme

- **Type:** boolean
- **Required:** No

### enableSpotlight

- **Type:** boolean
- **Required:** No

### enableTabOrganizer

- **Type:** boolean
- **Required:** No

### enableVerticalNavSeamlessSwitching

- **Type:** boolean
- **Required:** No

### enableVertNavThemedIconsEnabled

- **Type:** boolean
- **Required:** No

### listViewIleBypassLayout

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Indicates whether users can inline edit any field they have edit access to in list views, regardless of page layout restrictions (`true`) or not (`false`). The default is `false`. Applies to Lightning Experience only.

### listViewIleMultiRecordType

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Indicates whether users can inline edit fields in list views that contain records of more than one record type (`true`) or not (`false`). The default is `false`. Applies to Lightning Experience only. Inline editing with multiple record types applies to list views rendered with Lightning Web Components (LWC).

### multiColumnSort

- **Type:** boolean
- **Required:** No

### multiColumnSortLv

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** Indicates whether users can sort list views by multiple columns (`true`) or not (`false`). The default is `true`.

### multiColumnSortRl

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** Indicates whether users can sort related lists by multiple columns (`true`) or not (`false`). The default is `true`.

### usersEditSharedListViews

- **Type:** boolean
- **Required:** No

## Declarative Metadata Sample Definition

The following is an example of a UserInterfaceSettings component.

```
<?xml version="1.0" encoding="UTF-8"?>
<UserInterfaceSettings xmlns="http://soap.sforce.com/2006/04/metadata">
  <enableDeleteFieldHistory>false</enableDeleteFieldHistory>
  <enableInlineEdit>true</enableInlineEdit>
  <enableHoverDetails>false</enableHoverDetails>
  <enableQuickCreate>true</enableQuickCreate>
  <enablePersonalCanvas>false</enablePersonalCanvas>
  <enableClickjackUserPageHeaderless>true</enableClickjackUserPageHeaderless>
</UserInterfaceSettings>
```

## Example Package Manifest

The following is an example package manifest used to deploy or retrieve the user interface settings metadata for an organization:

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
	<types>
 <members>UserInterface</members>
 <name>Settings</name>
	</types>
	<version>46.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

