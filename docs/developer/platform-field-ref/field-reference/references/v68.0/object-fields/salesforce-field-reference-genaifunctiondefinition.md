---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 33bdaba2d37f449b610895fdb98dd74a1ef052a9b8c2ac4032bceba6eb7506bd
title: GenAiFunctionDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-genaifunctiondefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-genaifunctiondefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2690251e1477e39fd10c956b447fe4f4557a32fa234f0a4e99a4191fc54db102
products:
  - Salesforce Platform
---

# GenAiFunctionDefinition

Represents an agent action. This object is available in API version 60.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [GenAiFunctionDefinition](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_genaifunctiondefinition.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |131072| | |
|`DeveloperName`|Generative AI Function Definition Name|string| |80| | |
|`Id`|Generative AI Function Definition ID|id| |18| | |
|`InvocationTarget`|Invocation Target|picklist| |255| | |
|`InvocationTargetType`|Generative AI Function Type Definition ID|picklist| |255| | |
|`IsConfirmationRequired`|Is Confirmation Required|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsIncludeInProgressIndicator`|Is Include In Progress Indicator|boolean| | | | |
|`IsLocal`|Is Local|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LocalDeveloperName`|LocalDeveloperName|string| |255| | |
|`MasterLabel`|Generative AI Function Definition Master Label|string| |255| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`ParentId`|Generative AI Planner Function Definition ID|reference| |18| | |
|`PlannerId`|Generative AI Planner Definition ID|reference| |18| | |
|`PluginId`|Generative AI Plugin Definition ID|reference| |18| | |
|`ProgressIndicatorMessage`|Progress Indicator Message|textarea| |255| | |
|`Source`|Generative AI Function Definition ID|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

