---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f2f9fee3900308ed39e1160b10a7a21e35be68abad17df3e9b628dc0481c711e
title: DatasetExportPart
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-datasetexportpart.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-datasetexportpart.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a552dd7fff70cb6b2a204a85d7f851c72b6b86c5e07e873a01dbe4372c9f1f30
products:
  - Salesforce Platform
---

# DatasetExportPart

Represents a dataset exported from CRM Analytics. When a dataset is exported, the data is converted into a .csv file and the schema is stored in a separate JSON file. These files are stored in two objects: DatasetExport and DatasetExportPart. DatasetExportPart contains parts of the .csv file.

## Version

Introduced in API version 41.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Fields

### CompressedDataFileLength

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** This field is required when a record in an object contains a BLOB (binary large object) field. In the DataExportPart object, DataFile is the BLOB field.

### DataFile

- **Type:** base64
- **Properties:** Create, Update
- **Description:** Contains a part of the dataset data from the generated .csv file. Maximum size is 32 MB.

### DataFileLength

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** This field is required when a record in an object contains a BLOB (binary large object) field. In the DataExportPart object, DataFile is the BLOB field.

### DatasetExportId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** ID of the parent record that the part record is associated with.
- **Relationship name:** DatasetExport
- **Relationship type:** relationship
- **Refers to:** [DatasetExport](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-datasetexport.html)

### Owner

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** User ID of the owner, as specified in the `userId` parameter in the export node of the dataflow that created the record. Only the specified owner can read the content of the record.

### PartNumber

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Used with the DatasetExportId to uniquely identify the data part. Parts are assembled sequentially based on their numbers.

## Usage

This object is used with the DatasetExport object for exporting data from a dataset in CRM Analytics for use in Einstein Discovery. An export is initiated using the export node in an Analytics dataflow.

