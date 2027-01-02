---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e75b7d5507da5ce4b77b1f36254fc0b9b7a64e19ea4b4698f4b174d93df0ab5
title: DataKitObjectDependency
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-datakitobjectdependency.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-datakitobjectdependency.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 205f37dcba816b292315c1937d65b6fd01ce1db3c7505edccc28eecd6a177193
products:
  - Salesforce Platform
---

# DataKitObjectDependency

Represents the dependency between two data kit objects. The object templates are added inside the data kit.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. Because changing terms in our code can break current implementations, we maintained this metadata type’s name.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

`DataKitObjectDependency` components have the suffix `.DataKitObjectDependency` and are stored in the `DataKitObjectDependency` folder.

## Version

Introduced in API version 65.0.

## Special Access Rules

You need the Salesforce CustomizeApplication permission to access this object.

## Fields

### dataPackageKitDef

- **Type:** string
- **Required:** Yes
- **Description:** Required. The ID of the linked `DataPackageKitDefinition.`

### developerName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the `DataKitObjectDependency`. This name can contain only underscores and alphanumeric characters and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. Label that identifies the data kit object dependency.

### sourceObject

- **Type:** string
- **Required:** Yes
- **Description:** The source data kit object template that the target object depends on.

### sourceObjectType

- **Type:** string
- **Required:** Yes
- **Description:** Required. The type of the source object referenced in the data kit. Valid values are:

### targetObject

- **Type:** string
- **Required:** Yes
- **Description:** Required. The target data kit object template that depends on the source object.

