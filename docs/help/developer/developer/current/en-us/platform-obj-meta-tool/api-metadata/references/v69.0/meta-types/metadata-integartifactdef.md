---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: af5663bdc24c2e3249f53443304fcd5a7fcbeb426dcdb6d8a60f372006724527
title: IntegArtifactDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-integartifactdef.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-integartifactdef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 373dda18f95b0637d5c284815c4eef5fa9b77f08e295e6aaad824b0b077d7b53
products:
  - Salesforce Platform
---

# IntegArtifactDef

Represents a custom flow connector that you can use to extend flows to an external service.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

`IntegArtifactDef` components have the suffix `.integArtifactDef` and are stored in the `integArtifactDefs` folder.

## Version

Introduced in API version 66.0.

## Special Access Rules

Only users with the CustomConnectors permission can access this metadata type.

## Fields

### description

- **Type:** string
- **Required:** Yes
- **Description:** Required. The detailed text description of the integration artifact’s overall purpose and functionality.

### displayName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the integration artifact.

### groupId

- **Type:** string
- **Required:** Yes
- **Description:** Required. The identifier that groups related integration artifacts.

### iconName

- **Type:** string
- **Required:** No
- **Description:** The name of the icon for the integration artifact.

### isGlobal

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the integration artifact is global. A value of `true` indicates that the artifact is global. A value of `false` indicates that the artifact isn't global.

## Declarative Metadata Sample Definition

This XML is an example of an IntegArtifactDef component.

```
<?xml version="1.0" encoding="UTF-8"?>
<IntegArtifactDef xmlns="http://soap.sforce.com/2006/04/metadata">
    <description>Connects Salesforce Flow to MySystem</description>
    <displayName>My Connector</displayName>
    <groupId>com.example.myconnector</groupId>
    <iconName>MyConnectorIcon</iconName>
    <isGlobal>true</isGlobal>
</IntegArtifactDef>
```

**note:** Don’t add a <developerName> element to the metadata. Salesforce derives the connector’s developer name from the folder name under `integArtifactDefs`.

This XML is an example `package.xml` file that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>IntegArtifactDef</name>
    </types>
    <version>68.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

