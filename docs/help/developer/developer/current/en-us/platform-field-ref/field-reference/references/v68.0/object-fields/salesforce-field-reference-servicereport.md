---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 846c6929eea6ead91481b13f28d8c2264057e698aeed5ae06d02da323ae2c0c5
title: ServiceReport
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-servicereport.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-servicereport.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a933c5c5e2c5c7904326b9d64e78b3282f1836ff47afb5deedbc665893d87dbc
products:
  - Salesforce Platform
---

# ServiceReport

Represents a report that summarizes a work order, work order line item, or service appointment.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ServiceReport](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_servicereport.htm) in the *Field Service Developer Guide* and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ContentVersionDocumentId`|Content Version ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DocumentBody`|Document Body|base64| | | | |
|`DocumentContentType`|Document Content Type|picklist| |255| | |
|`DocumentLength`|Document Length|int|9| | | |
|`DocumentName`|Document Name|string| |40| | |
|`Id`|Service Report ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsSigned`|Signed|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParentId`|Parent ID|reference| |18| | |
|`ServiceReportLanguage`|Service Report Language|picklist| |255| | |
|`ServiceReportNumber`|Service Report Name|string| |255| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Template`|Service Report Template|string| |255| | |

## ServiceReportHistory

History for tracked fields of ServiceReport.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Service Report History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`ServiceReportId`|Service Report ID|reference| |18| | |

