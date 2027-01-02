---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e22764d74c99d2937b2f0f6e675077aadebe5b5b34ac998298059e2695f05c5b
title: CodeSetBundle
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-codesetbundle.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-codesetbundle.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0311546a1b33c1d906ec7f9e85236472f75dbddf30846b0874d8439809acc4d1
products:
  - Salesforce Platform
---

# CodeSetBundle

Represents a group of code sets across multiple systems and versions. All of these code sets refer to the same conceptual entity. This object is available in API version 59.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see CodeSetBundle in the *Agentforce Health Developer Guide* and *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CodeSet10Id`|Code Set ID|reference| |18| | |
|`CodeSet11Id`|Code Set ID|reference| |18| | |
|`CodeSet12Id`|Code Set ID|reference| |18| | |
|`CodeSet13Id`|Code Set ID|reference| |18| | |
|`CodeSet14Id`|Code Set ID|reference| |18| | |
|`CodeSet15Id`|Code Set ID|reference| |18| | |
|`CodeSet1Id`|Code Set ID|reference| |18| | |
|`CodeSet2Id`|Code Set ID|reference| |18| | |
|`CodeSet3Id`|Code Set ID|reference| |18| | |
|`CodeSet4Id`|Code Set ID|reference| |18| | |
|`CodeSet5Id`|Code Set ID|reference| |18| | |
|`CodeSet6Id`|Code Set ID|reference| |18| | |
|`CodeSet7Id`|Code Set ID|reference| |18| | |
|`CodeSet8Id`|Code Set ID|reference| |18| | |
|`CodeSet9Id`|Code Set ID|reference| |18| | |
|`CodeSetBundleKey`|Code Set Bundle Key|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Code Set Bundle ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|multipicklist| |4099|0| |

## CodeSetBundleHistory

History for tracked fields of CodeSetBundle.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CodeSetBundleId`|Code Set Bundle ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Code Set Bundle History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## CodeSetBundleShare

Sharing for CodeSetBundle.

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

