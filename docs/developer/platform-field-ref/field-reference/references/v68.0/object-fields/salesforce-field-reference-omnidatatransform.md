---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c13858de34863bf44031bf08eff1d9cce9100d5bea3905c8d22d3d4e0a484677
title: OmniDataTransform
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-omnidatatransform.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-omnidatatransform.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 43a5fbfe1b3800da409543005c55d1fda2db0343765be0fa2360e6c8f96f7e9c
products:
  - Salesforce Platform
---

# OmniDataTransform

For internal use only.

For more information, see OmniDataTransform in the *Object Reference for Salesforce and Lightning Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BatchSize`|Batch Size|double| | |4|0|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|string| |255| | |
|`ExpectedInputJson`|Expected Input JSON|textarea| |131072| | |
|`ExpectedInputOtherData`|Expected Input Other Data|textarea| |131072| | |
|`ExpectedInputXml`|Expected Input XML|textarea| |131072| | |
|`ExpectedOutputJson`|Expected Output JSON|textarea| |131072| | |
|`ExpectedOutputOtherData`|Expected Output Other Data|textarea| |131072| | |
|`ExpectedOutputXml`|Expected Output XML|textarea| |131072| | |
|`GlobalKey`|Global Key|string| |80| | |
|`Id`|Omni Data Transformations ID|id| |18| | |
|`InputParsingClass`|Input Parsing Class|string| |255| | |
|`InputType`|Input Type|picklist| |255| | |
|`IsActive`|Active|boolean| | | | |
|`IsAssignmentRulesUsed`|Assignment Rules Used|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsDeletedOnSuccess`|Deleted On Success|boolean| | | | |
|`IsErrorIgnored`|Error Ignored|boolean| | | | |
|`IsFieldLevelSecurityEnabled`|Field Level Security Enabled|boolean| | | | |
|`IsNullInputsIncludedInOutput`|Null Inputs Included in Output|boolean| | | | |
|`IsProcessSuperBulk`|Process Super Bulk|boolean| | | | |
|`IsRollbackOnError`|Rollback On Error|boolean| | | | |
|`IsSourceObjectDefault`|Source Object Default|boolean| | | | |
|`IsXmlDeclarationRemoved`|XML Declaration Removed|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|API Name|string| |80| | |
|`Namespace`|Namespace|string| |15| | |
|`OutputParsingClass`|Output Parsing Class|string| |255| | |
|`OutputType`|Output Type|picklist| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PreprocessorClassName`|Preprocessor Class Name|string| |255| | |
|`PreviewJsonData`|Preview JSON Data|textarea| |131072| | |
|`PreviewOtherData`|Preview Other Data|textarea| |131072| | |
|`PreviewSourceObjectData`|Preview Source Object Data|textarea| |131072| | |
|`PreviewXmlData`|Preview XML Data|textarea| |131072| | |
|`RequiredPermission`|Required Permission|string| |255| | |
|`ResponseCacheTtlMinutes`|Response Cache Time-to-Live In Minutes|double| | |4|0|
|`ResponseCacheType`|Response Cache Type|picklist| |255| | |
|`SourceObject`|Source Object|string| |255| | |
|`SynchronousProcessThreshold`|Synchronous Process Threshold|double| | |3|0|
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TargetOutputDocumentIdentifier`|Target Output Document ID|string| |80| | |
|`TargetOutputFileName`|Target Output File Name|string| |255| | |
|`Type`|Type|picklist| |255| | |
|`UniqueName`|Unique Name|string| |255| | |
|`VersionNumber`|Version|double| | |18|0|
|`XmlOutputTagsOrder`|XML Output Tags Order|textarea| |131072| | |

## OmniDataTransformShare

Sharing for OmniDataTransform.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Share](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessLevel`|Custom Object Access|picklist| |40| | |
|`Id`|Custom Object Share ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParentId`|Parent ID|reference| |18| | |
|`RowCause`|Row Cause|picklist| |40| | |
|`UserOrGroupId`|User/Group ID|reference| |18| | |

