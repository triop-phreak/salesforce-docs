---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9978449f537d8c4bc8e2054b8fa71212c58a1548d12055657203ae4afcc23378
title: WaveAnalyticAssetCollection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-waveanalyticassetcollection.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-waveanalyticassetcollection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a638cd2349efd4624269abbf68d9ed8781c422c313bdec38fbe71b4bd089fec8
products:
  - Salesforce Platform
---
# WaveAnalyticAssetCollection

Represents a collection of Analytics assets.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

WaveAnalyticsAssetCollection components have the suffix `.collection` and are stored in the `wave` folder.

## Version

WaveAnalyticsAssetCollection components are available in API version 58.0 and later.

## Fields

### collectionType

- **Type:** string
- **Required:** Yes
- **Description:** The collection type.

### color

- **Type:** string
- **Required:** Yes
- **Description:** The display color for the collection.

### description

- **Type:** string
- **Required:** No
- **Description:** The description that appears in the user interface.

### folder

- **Type:** string
- **Required:** No
- **Description:** The internal API name of the folder or application.

### items

- **Type:** [WaveAnalyticAssetCollectionItem[]](#waveanalyticassetcollectionitem-type)
- **Required:** No
- **Description:** A list of Analytics asset items.

### label

- **Type:** string
- **Required:** Yes
- **Description:** The label for the collection.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** The master label for this component. This display value is the internal label that isn't translated.

### shares

- **Type:** [FolderShare[]](./metadata-foldershare.md)
- **Required:** No
- **Description:** The folder sharing rules.

## WaveAnalyticAssetCollectionItem Type

WaveAnalyticAssetCollectionItem represents an Analytics asset item.

### Fields

#### asset

- **Type:** string
- **Required:** No
- **Description:** The asset name.

#### assetType

- **Type:** string
- **Required:** No
- **Description:** The asset type.

#### sortOrder

- **Type:** int
- **Required:** No
- **Description:** The sort order for the asset.

## Declarative Metadata Sample Definition

The following is an example of a WaveAnalyticAssetCollection component.

```
<?xml version="1.0" encoding="UTF-8"?>  
<WaveAnalyticsAssetCollection xmlns="http://soap.sforce.com/2006/04/metadata">
  <collectionType>static</collectionType>
  <color>#1b96ff</color>
  <description>A collection of my Dashboards</description>
  <folder>Shared</folder>
  <label>My Dashboard Collection</label>
  <items>
     <item>
        <asset>Dashboard One</asset>
        <assetType>dashboard</assetType>
        <sortOrder>1</sortOrder>
     </item>
     <item>
        <asset>Dashboard Two</asset>
        <assetType>dashboard</assetType>
        <sortOrder>2</sortOrder>
     </item>
  </items>
  <shares>
    <accessLevel>EditAllContents</accessLevel>
    <sharedTo>shareswith@org.ee</sharedTo>
    <sharedToType>User</sharedToType>
  </shares>
</WaveAnalyticsAssetCollection>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

