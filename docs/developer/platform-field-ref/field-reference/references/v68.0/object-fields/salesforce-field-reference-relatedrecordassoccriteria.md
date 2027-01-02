---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 447ca61eff1ca8326a5d90e461de1c997ca4770a7dc2ab9d95b41d625c3251bb
title: RelatedRecordAssocCriteria
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-relatedrecordassoccriteria.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-relatedrecordassoccriteria.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 66a34f376101a2736689c432b308a8ed17733fd7d1c2517a9d66b5204a29bc3b
products:
  - Salesforce Platform
---

# RelatedRecordAssocCriteria

Defines criteria for automatically linking records like accounts, leads, opportunities, and cases with the branches that work with them. This object is available in API version 52.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see RelatedRecordAssocCriteria in the *Financial Services Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AssociationHandlerApexClassId`|Class ID|reference| |18| | |
|`AssociationType`|Association Type|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|string| |255| | |
|`DeveloperName`|Name|string| |80| | |
|`EventType`|Event Type|picklist| |255| | |
|`Id`|Related Record Association ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`PreCondition`|Precondition|string| |255| | |
|`ReferenceObject`|Reference Object|picklist| |255| | |
|`SelectedOwnerField`|Selected Owner Field|string| |255| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

