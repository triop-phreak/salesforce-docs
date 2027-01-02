---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b89197dffd501d47ed9c5a3b99a5f25b453e3c18a317bd71d01d437e41ca43a6
title: CatalogedApiArtifactVersionInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-catalogedapiartifactversioninfo.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-catalogedapiartifactversioninfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 79d91695418fbbbce71eea4c4452038aa161e0642f6c0a246fd42852f4ab0ff6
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

