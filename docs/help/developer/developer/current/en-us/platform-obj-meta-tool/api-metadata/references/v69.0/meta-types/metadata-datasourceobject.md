---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 68c99aabddace185aaaab28c6270fe48b7f2c35fcb8ffca57245b794c860ddce
title: DataSourceObject
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-datasourceobject.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-datasourceobject.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b984d0d224e874099c3a53b4589bf9ea801243aea84aeb53e87521705187862f
products:
  - Salesforce Platform
---

# DataSourceObject

Represents the object from where the data was sourced.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

DataSourceObject components have the suffix `dataSourceObject` and are stored in the `mktDataSourceObjects` folder.

## Version

Introduced in API version 50.0.

## Special Access Rules

You need the Salesforce Customize Application permission to access this metadata type.

## Fields

### accelerationEnabled

- **Type:** AccelerationEnabled (enumeration of type string)
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** Acceleration of data stream processing.
- **Possible values:**
  - **Yes**
  - **No**

### additionalDLOInfoJson

- **Type:** string
- **Required:** No
- **Description:** Additional information about the Directory Table data lake object (DLO), such as the directory path and file pattern.

### creationType

- **Type:** string
- **Required:** No
- **Description:** Indicates whether this object was added by the user or as part of a standard taxonomy.

### dataConnection

- **Type:** string
- **Required:** No
- **Description:** The source data connector for the Directory Table DLO.

### dataSource

- **Type:** string
- **Required:** Yes
- **Description:** Required. The system where the data was sourced.

### dataSourceFields

- **Type:** [DataSourceField[]](./metadata-datasourcefield.md)
- **Required:** No
- **Description:** An array of data source fields.

### dmoDeveloperName

- **Type:** string
- **Required:** No
- **Description:** The developer name of the Directory Table data model object (DMO).

### dmoLabel

- **Type:** string
- **Required:** No
- **Description:** The UI name of the Directory Table DMO.

### externalDatabaseName

- **Type:** string
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** The name of the external database for the data source object.

### externalObjectName

- **Type:** string
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** The external data source object.

### externalRecordIdentifier

- **Type:** string
- **Required:** No
- **Description:** The identifier for the data source.

### externalSchemaName

- **Type:** string
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** The name of the schema within the external database.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The UI name for the data source object.

### objectCategory

- **Type:** string
- **Required:** No
- **Description:** The category of the data source object.

### objectType

- **Type:** DataObjectType (enumeration of type string)
- **Required:** No
- **Description:** The object type. Possible values are:

- API
- Object
- Table

### sourceObject

- **Type:** string
- **Required:** No
- **Description:** The developer name of the source object for the data source object.

### storageType

- **Type:** StorageType (enumeration of type string)
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** The type of storage used for data source object. Possible values are:

- External
- Local

### templateVersion

- **Type:** int
- **Required:** No
- **Description:** The version number of the data source object.

