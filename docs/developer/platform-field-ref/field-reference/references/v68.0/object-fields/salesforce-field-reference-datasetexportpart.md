---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b6466d3c3ed32f6bef7fef7f242e6a4213b87d8a107c440add30827a8c53ee73
title: DatasetExportPart
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-datasetexportpart.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-datasetexportpart.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d6fe7b0bfd6e2e59dcf42561d8597e0e799228833a29c61f8e72fa2534dd545
products:
  - Salesforce Platform
---

# DatasetExportPart

Represents a dataset exported from CRM Analytics. When a dataset is exported, the data is converted into a .csv file and the schema is stored in a separate JSON file. These files are stored in two objects: DatasetExport and DatasetExportPart. DatasetExportPart contains parts of the .csv file.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [DatasetExportPart](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_datasetexportpart.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CompressedDataFileLength`|Compressed Data File Length|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataFile`|Data File|base64| | | | |
|`DataFileLength`|Data File Length|int|9| | | |
|`DatasetExportId`|Dataset Export ID|reference| |18| | |
|`Id`|Dataset Export Part ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Owner`|Owner|string| |18| | |
|`PartNumber`|Part Number|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

