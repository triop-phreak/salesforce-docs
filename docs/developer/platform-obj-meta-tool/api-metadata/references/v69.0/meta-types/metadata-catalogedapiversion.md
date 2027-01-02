---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: daed13999c4b112e8b32a281e1a61ac0fca7d3793a49600a08b086b1393ec0da
title: CatalogedApiVersion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-catalogedapiversion.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-catalogedapiversion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 90c01505ef843b39a2627c82376c2c79ada6027fc1515d56d96e08c68e487405
products:
  - Salesforce Platform
---

# CatalogedApiVersion

Represents a version of an API that is consumable in Salesforce using API Catalog.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

CatalogedApiVersion components have the suffix `.catalogedApiVersion` and are stored in the `catalogedApiVersions` folder.

## Version

Introduced in API version 65.0.

## Fields

### catalogedApi

- **Type:** string
- **Required:** Yes
- **Description:** Required. An API managed for consumption in Salesforce using API Catalog.

### description

- **Type:** string
- **Required:** No
- **Description:** The description defined when the API is cataloged.

### externalSourceIdentifier

- **Type:** string
- **Required:** No
- **Description:** The ID of the API in the external source that it's imported from.

### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. The API name as it appears in API Catalog.

### version

- **Type:** string
- **Required:** Yes
- **Description:** Required. The ID of the API version information.

## Declarative Metadata Sample Definition

This XML is an example of a CatalogedApiVersion component.

```
<?xml version="1.0" encoding="UTF-8"?>
<CatalogedApiVersion xmlns="http://soap.sforce.com/2006/04/metadata">
    <catalogedApi>PetstoreEngineeringv109C60C7C</catalogedApi>
    <externalSourceIdentifier>urn:ms:03ff2c74-d0ea-4eba-a536-36dfd2d0fdbb:api-project::petstore-engineering/v1</externalSourceIdentifier>
    <label>petstore-engineering</label>
    <version>v1lwWZmDFyJYIFValk</version>
</CatalogedApiVersion>
```

