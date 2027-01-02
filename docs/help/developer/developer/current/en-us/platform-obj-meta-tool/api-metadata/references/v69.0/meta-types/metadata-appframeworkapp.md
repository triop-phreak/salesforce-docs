---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3c07a2c998d9f8795c922407b439db3a55b77a2a58b61a5d7b386f29e81d150a
title: AppFrameworkApp
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-appframeworkapp.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-appframeworkapp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e18a7bae89f322e488cf2079bf1dbe5c3ae3b807d3d3b6d11fa71f2808f8402e
products:
  - Salesforce Platform
---

# AppFrameworkApp

Represents an installed app framework app.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

`AppFrameworkApp` components have the suffix `.appFrameworkApp` and are stored in the `appFrameworkApps` folder.

## Version

Introduced in API version 68.0.

## Fields

### appAssetVersion

- **Type:** double
- **Required:** No
- **Description:** The API version of the assets in the app.

### appTemplate

- **Type:** string
- **Required:** No
- **Description:** The name of the template used to install the app.

### description

- **Type:** string
- **Required:** No
- **Description:** The description of the app.

### installedAssets

- **Type:** [AppFrameworkInstalledAsset[]](#appframeworkinstalledasset-type)
- **Required:** No
- **Description:** The installed assets associated with the app. An app has 1 or more installed assets.

### label

- **Type:** string
- **Required:** Yes
- **Description:** Required

### templateSubtype

- **Type:** string
- **Required:** No
- **Description:** The subtype of the template used to install the app. Valid values include `Tableau`, `DataCloud`, `AgentforceAnalytics`, `Flow`, `Dashboard`, `Visualization`, `SemanticModel`, `Metric`, and `Extension`.

### templateType

- **Type:** string
- **Required:** No
- **Description:** The type of the template used to install the app. Valid values include `App` and `Component`.

### templateVersion

- **Type:** string
- **Required:** No
- **Description:** The version of the template used to install the app.

## AppFrameworkInstalledAsset Type

An installed asset in an app.

### Fields

#### appAssetVersion

- **Type:** double
- **Required:** No
- **Description:** The API version of the installed asset.

#### asset

- **Type:** string
- **Required:** Yes
- **Description:** Required

#### tags

- **Type:** string
- **Required:** No
- **Description:** A list of the tags for the installed asset.

#### templateAssetSourceName

- **Type:** string
- **Required:** Yes
- **Description:** Required

#### type

- **Type:** string
- **Required:** Yes
- **Description:** The type of the installed asset. Valid values include `Dashboard` and `Workspace`.

## Declarative Metadata Sample Definition

The following is an example of a AppFramework component.

```
<?xml version="1.0" encoding="UTF-8"?>
<AppFrameworkApp xmlns="http://soap.sforce.com/2006/04/metadata">
    <appAssetVersion>68.0</appAssetVersion>
    <appTemplate>basic_template</appTemplate>
    <description>Basic template app</description>
    <installedAssets>
        <appAssetVersion>68.0</appAssetVersion>
        <asset>Workspace1</asset>
        <templateAssetSourceName>Workspace1</templateAssetSourceName>
        <type>Workspace</type>
    </installedAssets>
    <installedAssets>
        <appAssetVersion>68.0</appAssetVersion>
        <asset>Dashboard1</asset>
        <templateAssetSourceName>Dashboard1</templateAssetSourceName>
        <type>Dashboard</type>
    </installedAssets>
    <installedAssets>
        <appAssetVersion>68.0</appAssetVersion>
        <asset>Dashboard2</asset>
        <templateAssetSourceName>Dashboard2</templateAssetSourceName>
        <type>Dashboard</type>
    </installedAssets>
    <installedAssets>
        <appAssetVersion>68.0</appAssetVersion>
        <asset>Dashboard3</asset>
        <templateAssetSourceName>Dashboard3</templateAssetSourceName>
        <type>Dashboard</type>
    </installedAssets>
    <label>Basic Test Template app</label>
    <templateType>APP</templateType>
    <templateVersion>1.0</templateVersion>
</AppFrameworkApp>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>Dashboard1</members>
        <members>Dashboard2</members>
        <members>Dashboard3</members>
        <name>AnalyticsDashboard</name>
    </types>
    <types>
        <members>Workspace1</members>
        <name>AnalyticsWorkspace</name>
    </types>
    <types>
        <members>BasicTemplate_app</members>
        <name>AppFrameworkApp</name>
    </types>
    <version>68.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

