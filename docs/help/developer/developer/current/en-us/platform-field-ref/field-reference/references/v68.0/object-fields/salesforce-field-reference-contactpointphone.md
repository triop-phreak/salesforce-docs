---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d836a90203c8e2e76b1536ef41f61d3f7bc00b0f768aec082c458221be16afb0
title: ContactPointPhone
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-contactpointphone.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-contactpointphone.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 46bd6c6b2d0547686ed12989a87e2b9f8f896fac3c6f9738f12302b2775e9606
products:
  - Salesforce Platform
---

# ContactPointPhone

Represents a contact’s phone number, which is associated with an individual or person account. This object is available in API version 48.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ContactPointPhone](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contactpointphone.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActiveFromDate`|Active from Date|date| | | | |
|`ActiveToDate`|Active to Date|date| | | | |
|`AreaCode`|Area code|string| |30| | |
|`BestTimeToContactEndTime`|Best time to contact end time|time| | | | |
|`BestTimeToContactStartTime`|Best time to contact start time|time| | | | |
|`BestTimeToContactTimezone`|Best time to contact time zone|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ExtensionNumber`|Extension number|string| |30| | |
|`FormattedInternationalPhoneNumber`|Formatted international phone number|string| |250| | |
|`FormattedNationalPhoneNumber`|Formatted national phone number|string| |250| | |
|`Id`|Contact Point Phone ID|id| |18| | |
|`IsBusinessPhone`|Is business phone|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsFaxCapable`|Is fax capable|boolean| | | | |
|`IsPersonalPhone`|Is personal phone|boolean| | | | |
|`IsPrimary`|Is Primary|boolean| | | | |
|`IsSmsCapable`|Is SMS capable|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ParentId`|Parent ID|reference| |18| | |
|`PhoneType`|Phone Type|picklist| |255| | |
|`PreferenceRank`|Preference Rank|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TelephoneNumber`|Telephone number|phone| |40| | |
|`UsageType`|Usage Type|picklist| |40| | |

## ContactPointPhoneHistory

History for tracked fields of ContactPointPhone.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ContactPointPhoneId`|Contact Point Phone ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Contact Point Phone History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## ContactPointPhoneShare

Sharing for ContactPointPhone.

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

