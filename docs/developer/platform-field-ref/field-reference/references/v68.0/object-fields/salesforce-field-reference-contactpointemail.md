---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1a157800c9115e33c0f4061632f76584e8e9e6530fd81c912d730f301c3d1f8b
title: ContactPointEmail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-contactpointemail.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-contactpointemail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a87c611d83ed12d0a78825158a5ff554ba1a343f562c55e78040d34cc21842a5
products:
  - Salesforce Platform
---

# ContactPointEmail

Represents a contact’s email, which is associated with an individual or person account. This object is available in API version 48.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ContactPointEmail](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contactpointemail.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActiveFromDate`|Active from Date|date| | | | |
|`ActiveToDate`|Active to Date|date| | | | |
|`BestTimeToContactEndTime`|Best time to contact end time|time| | | | |
|`BestTimeToContactStartTime`|Best time to contact start time|time| | | | |
|`BestTimeToContactTimezone`|Best time to contact time zone|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EmailAddress`|Email address|email| |80| | |
|`EmailDomain`|Email domain|string| |250| | |
|`EmailLatestBounceDateTime`|Email latest bounce date time|datetime| | | | |
|`EmailLatestBounceReasonText`|Email latest bounce reason text|string| |250| | |
|`EmailMailBox`|Email mail box|string| |250| | |
|`Id`|Contact Point Email ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsPrimary`|Is Primary|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ParentId`|Parent ID|reference| |18| | |
|`PreferenceRank`|Preference Rank|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UsageType`|Usage Type|picklist| |40| | |

## ContactPointEmailHistory

History for tracked fields of ContactPointEmail.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ContactPointEmailId`|Contact Point Email ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Contact Point Email History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## ContactPointEmailShare

Sharing for ContactPointEmail.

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

