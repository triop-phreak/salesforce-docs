---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 960333002ce44eba3f1f3653c1a9650af798902cf8e80102ac53d0a66c3f60d1
title: DecisionTableDatasetLink
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-decisiontabledatasetlink.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-decisiontabledatasetlink.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fb8c6f0cebcae72f808695e712dfb877b6d5b14deeb39455fb76339f0d66649d
products:
  - Salesforce Platform
---

# DecisionTableDatasetLink

Represents a dataset link associated with a decision table. Use dataset links in a decision table to select multiple source objects whose field values the decision table must evaluate and provide outcomes for.

For more information, see DecisionTableDatasetLink in the *Industries Common Resources Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DecisionTableId`|Decision Table ID|reference| |18| | |
|`Description`|Description|textarea| |1000| | |
|`DeveloperName`|Name|string| |80| | |
|`Id`|Decision Table Payload ID|id| |18| | |
|`IsDefault`|Is Default|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`SetupName`|Name|string| |120| | |
|`SourceObject`|Source Object|string| |120| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

