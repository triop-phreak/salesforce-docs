---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: efaa9b58fea20650f404554fa8bc397f465eaa1ca28e45afb3663baa32824ee6
title: CatalogedApiArtifactVersionInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-catalogedapiartifactversioninfo.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-catalogedapiartifactversioninfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c34a9500630dd61aa8bcd5cc394598c94ec7f9a1796908d79186125325901d93
products:
  - Salesforce Platform
---
# CatalogedApiArtifactVersionInfo

Represents API version information in API Catalog that’s referenced by other entities.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

CatalogedApiArtifactVersionInfo components have the suffix `.catalogedApiArtifactVersionInfo` and are stored in the `catalogedApiArtifactVersionInfos` folder.

## Version

Introduced in API version 65.0.

## Fields

### releaseNotes

- **Type:** string
- **Required:** No
- **Description:** The API release notes.

### revision

- **Type:** int
- **Required:** No
- **Description:** The API revision.

### type

- **Type:** string
- **Required:** Yes
- **Description:** Required. The API type.

### version

- **Type:** string
- **Required:** Yes
- **Description:** Required. The API version.

## Declarative Metadata Sample Definition

This XML is an example of a CatalogedApiArtifactVersionInfo component.

```
<?xml version="1.0" encoding="UTF-8"?>
<CatalogedApiArtifactVersionInfo xmlns="http://soap.sforce.com/2006/04/metadata">
    <revision>1</revision>
    <type>API</type>
    <version>v1</version>
</CatalogedApiArtifactVersionInfo>
```

