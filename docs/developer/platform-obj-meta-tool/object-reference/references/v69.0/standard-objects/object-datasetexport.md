---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 57b9a3e63b3d60d6bbc200d1269699228388008b34368192b71a144c94ae0cfc
title: DatasetExport
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-datasetexport.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-datasetexport.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c877cd7d040a4d3cc830c8dab447c32be717d9e78713f1160288a9cef66d0797
products:
  - Salesforce Platform
---

# DatasetExport

Represents a dataset exported from CRM Analytics. When a dataset is exported, the data is converted into a .csv file and the schema is stored in a separate JSON file. These files are stored in two objects: DatasetExport and DatasetExportPart. DatasetExport acts as the header and includes the JSON schema.

## Version

Introduced in API version 41.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Fields

### CompressedMetadataLength

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** This field is required when a record in an object contains a BLOB (binary large object) field. In the DataExport object, Metadata is the BLOB field.

### Metadata

- **Type:** base64
- **Properties:** Create, Nillable, Update
- **Description:** Contains the JSON schema that describes the data in the CSV. This schema includes column metadata such as type, format, and defaultValue.

### MetadataLength

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** This field is required when a record in an object contains a BLOB (binary large object) field. In the DataExport object, Metadata is the BLOB field.

### Owner

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** User ID of the owner, as specified in the `userId` parameter in the export node of the dataflow that created the record. Only the specified owner can read the content of the record.

### PublisherInfo

- **Type:** string
- **Properties:** Create, Filter, idLookup, Sort, Update
- **Description:** Identifies the export record to facilitate searching when a user has multiple export records. By default, this column is set to the ID of the dataflow that generated the export record, concatenated with the name of the specific export node. PublisherInfo is unique within your organization.

  **note:** A dataflow can have multiple export nodes.

### PublisherType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Target of the export, as specified in the `target` parameter in the export node of the dataflow that created the record. The value must be `EinsteinDiscovery`.

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Status of the export. The possible values are:

- New
- InProgress
- Completed
- Canceled
- Failed
- **Possible values:**
  - **New** — New
  - **InProgress** — InProgress
  - **Completed** — Completed
  - **Canceled** — Canceled
  - **Failed** — Failed

  **note:** The content of the Metadata field can be downloaded when the status is Completed.

## Usage

This object is used with the DatasetExportPart object for exporting data from a dataset in CRM Analytics for use in Einstein Discovery. An export is initiated using the export node in an Analytics dataflow.

