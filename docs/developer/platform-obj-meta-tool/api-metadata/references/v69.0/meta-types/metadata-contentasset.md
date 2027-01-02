---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 98c8decf3f661222307c5cf4353741898591f3b080e42da262cb3519148b024a
title: ContentAsset
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-contentasset.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-contentasset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c5daeb866e6ae82f4b93895dec9c4df5428b732969a572da7feeaf57dd2308db
products:
  - Salesforce Platform
---

# ContentAsset

Represents the metadata for creating an asset file. Asset files enable a Salesforce file to be used for org setup and configuration purposes.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [MetadataWithContent](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadatawithcontent.md) and inherits its fields.

## File Suffix and Directory Location

ContentAsset components have the suffix `.asset` and are stored in the `contentassets` folder.

## Version

Introduced in API version 38.0.

## Special Access Rules

The system prevents metadata retrieval if the total size of the asset’s file content exceeds 30 MB. All pre-existing limits for packaging apply to asset files.

## Fields

### format

- **Type:** ContentAssetFormat (enumeration of type string)
- **Required:** No
- **Description:** Describes the format of the asset file.
- **Possible values:**
  - **Original** — A single asset file version.
  - **ZippedVersions** — Contains multiple versions of the asset file.

### isVisibleByExternalUsers

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 44.0
- **Description:** Indicates whether unauthenticated users can see the asset file (`true`) or not (`false`). If not specified, the default value is `false`.

### language

- **Type:** string
- **Required:** Yes
- **Description:** Required. The language of the asset file label.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The label for the asset file record, which displays in Setup.

### originNetwork

- **Type:** string
- **Required:** No
- **Description:** For deploys, the name of the Experience Cloud site the file is assigned upon creation. For retrievals, the name of the Experience Cloud site the file is assigned to appears in the field value. If `null`, the file wasn’t assigned to an Experience Cloud site.

### relationships

- **Type:** [ContentAssetRelationships](#contentassetrelationships-type)
- **Required:** No
- **Description:** The list of ContentAssetLinks that describe whether the asset file can be shared with the org.

### versions

- **Type:** [ContentAssetVersions](#contentassetversions-type)
- **Required:** Yes
- **Description:** Required. Captures basic information about the file version included the asset metadata. Typically the file has only one version.

## ContentAssetLink Type

Represents a relationship link for an asset file, and includes details about the level of access for the link.

### Fields

#### access

- **Type:** ContentAssetAccess (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The permission granted to the user of the shared file, determined by the permission the user already has.
- **Possible values:**
  - **VIEWER**
  - **COLLABORATOR**
  - **INFERRED**

#### isManagingWorkspace

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 39.0
- **Description:** Indicates whether the content asset resides in the workspace or not. When `true`, the content asset resides in the workspace. If not specified, the default value is `false`.

#### name

- **Type:** string
- **Required:** No
- **Description:** Reserved for future use.

## ContentAssetRelationships Type

Represents the relationships between an asset file and the locations it's linked with.

### Fields

#### emailTemplate

- **Type:** [ContentAssetLink[]](#contentassetlink-type)
- **Required:** No
- **Introduced:** API version 51.0
- **Description:** An array of email templates the content asset is related to.

#### insightsApplication

- **Type:** [ContentAssetLink[]](#contentassetlink-type)
- **Required:** No
- **Introduced:** API version 39.0
- **Description:** An array of the insights applications that use the content asset.

#### network

- **Type:** [ContentAssetLink[]](#contentassetlink-type)
- **Required:** No
- **Introduced:** API version 39.0
- **Description:** An array of networks that use the content asset.

#### organization

- **Type:** [ContentAssetLink](#contentassetlink-type)
- **Required:** No
- **Introduced:** API version 39.0
- **Description:** Stores information about sharing the asset file with the org. Maps to ContentDocumentLink.

#### workspace

- **Type:** [ContentAssetLink[]](#contentassetlink-type)
- **Required:** No
- **Introduced:** API version 39.0
- **Description:** An array of workspaces and libraries that own or share the content asset.

## ContentAssetVersion Type

Represents information about one file version included in the asset metadata.

### Fields

#### number

- **Type:** string
- **Required:** Yes
- **Description:** Required. The version number. This field is based on, or sets, the ContentVersion.

#### pathOnClient

- **Type:** string
- **Required:** Yes
- **Description:** Required. Describes the original filename of the file. This field maps to ContentVersion.PathOnClient. It provides the data for the ContentVersion Title field.

#### zipEntry

- **Type:** string
- **Required:** No
- **Description:** If the asset file has more than one version, `format` is `ZippedVersions`. In this case, `zipEntry` is the name of the file within the zip. If the asset file has only one version, this field is empty.

## ContentAssetVersions Type

Represents information about all file versions included in the asset metadata.

### Fields

#### version

- **Type:** [ContentAssetVersion[]](#contentassetversion-type)
- **Required:** No
- **Description:** A list of file versions for the asset.

## Declarative Metadata Sample Definition

The following is an example of a ContentAsset component.

```
<?xml version="1.0" encoding="UTF-8"?>
<ContentAsset xmlns="http://soap.sforce.com/2006/04/metadata">
    <masterLabel>some asset</masterLabel>
    <relationships>
        <organization>
            <access>VIEWER</access>
        </organization>
    </relationships>
    <versions>
        <version>
            <number>1</number>
            <pathOnClient>some asset.txt</pathOnClient>
        </version>
    </versions>
</ContentAsset>
```

For assets that include just one version, the format field can be omitted or specified with the value as `Original`. File assets with more than one version have versions wrapped in a zip file.

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>MyAsset</members>
        <name>ContentAsset</name>
    </types>
    <version>68.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

