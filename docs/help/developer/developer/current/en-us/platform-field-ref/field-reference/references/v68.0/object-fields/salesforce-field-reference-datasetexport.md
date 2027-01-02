---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 36ecd6507d3f089a280b2286289b118889f58d78a1366d436a601c2de9fbd507
title: DatasetExport
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-datasetexport.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-datasetexport.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dd77992208f10fb1a199682c09490f20b913865cc69b4a7b7674e375bc61010c
products:
  - Salesforce Platform
---

# DatasetExport

Represents a dataset exported from CRM Analytics. When a dataset is exported, the data is converted into a .csv file and the schema is stored in a separate JSON file. These files are stored in two objects: DatasetExport and DatasetExportPart. DatasetExport acts as the header and includes the JSON schema.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [DatasetExport](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_datasetexport.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CompressedMetadataLength`|Compressed Metadata Length|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Dataset Export ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Metadata`|Metadata|base64| | | | |
|`MetadataLength`|Metadata Length|int|9| | | |
|`Owner`|Owner|string| |18| | |
|`PublisherInfo`|Publisher Info|string| |1000| | |
|`PublisherType`|Publisher Type|picklist| |255| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

