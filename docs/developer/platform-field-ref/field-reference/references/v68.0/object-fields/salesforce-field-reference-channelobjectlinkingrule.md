---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 375abab2193c083551484f1989eb41af1fdcc85a31b2d9b12197269e4e3fcf38
title: ChannelObjectLinkingRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-channelobjectlinkingrule.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-channelobjectlinkingrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dd79c53fd376681e36810419613875e734718f60a29a46c8fa6daf1f4141c6a6
products:
  - Salesforce Platform
---

# ChannelObjectLinkingRule

Represents a rule for linking a channel interaction with an object (such as Lead or Contact). This object is available in API version 47.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ChannelObjectLinkingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_channelobjectlinkingrule.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActionForNoRecordFound`|Action For No Records Found|picklist| |255| | |
|`ActionForSingleRecordFound`|Action For Single Record Found|picklist| |255| | |
|`ChannelType`|Channel Type|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |4000| | |
|`DeveloperName`|Name|string| |80| | |
|`Id`|Channel Object Linking Rule ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsLinkedRecordOpenedAsSubTab`|Open Linked Record as a Subtab|boolean| | | | |
|`IsRuleActive`|Active|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`ObjectToLink`|Object To Link|picklist| |255| | |
|`RuleName`|Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

