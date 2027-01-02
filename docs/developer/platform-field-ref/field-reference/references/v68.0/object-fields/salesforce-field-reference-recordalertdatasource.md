---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dbf0940c670b5cfb77f07c04dd0cf646570ee89cc5b46bf3b7367a77892d14a4
title: RecordAlertDataSource
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-recordalertdatasource.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-recordalertdatasource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 88a59201475811d045cd3d748fbd2863a3bb3c1fba143964744d418c178ed952
products:
  - Salesforce Platform
---

# RecordAlertDataSource

Represents an internal or external source for record alert data. This object is available in API version 54.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see RecordAlertDataSource in the *Industries Common Resources Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApexClassId`|Class ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Data Source Name|string| |80| | |
|`Id`|Record Alert Data Source ID|id| |18| | |
|`IsActive`|Is Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Data Source Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|picklist| |255| | |

