---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 25ad98aa8e639ace9a899c105367211ad11ba03fb3986f4fd7d48b7fbf39250b
title: GroupCensusMember
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-groupcensusmember.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-groupcensusmember.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 67268610530ae9e14c6ccbbd239fc01c96fb94983e88aa860159779a20c3fa30
products:
  - Salesforce Platform
---

# GroupCensusMember

Represents personal information about a member, for example employee or association member, or their dependents. GroupCensusMember is used to estimate the insurance plan cost for the group. This object is also used in the enrollment process to retrieve the member and dependent details. Child object of GroupCensus. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see GroupCensusMember in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`Address`|Address|address| | | | |
|`AnnualEligibleSalary`|Annual Eligible Salary|currency| | |18|2|
|`AssociationWithPrimaryMbr`|Association with Primary Member|picklist| |255| | |
|`Birthdate`|Birthdate|date| | | | |
|`City`|City|string| |40| | |
|`ContactId`|Contact ID|reference| |18| | |
|`Country`|Country|string| |80| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DependentCount`|Dependent Count|int|9| | | |
|`Email`|Email|email| |80| | |
|`EventAction`|Event Action|picklist| |255| | |
|`EventEffectiveDate`|Event Effective Date|date| | | | |
|`EventType`|Event Type|picklist| |255| | |
|`FirstName`|First Name|string| |50| | |
|`FullTimeEquivalent`|Full Time Equivalent|double| | |2|1|
|`Gender`|Gender|picklist| |40| | |
|`GeocodeAccuracy`|Geocode Accuracy|picklist| |40| | |
|`GroupCensusId`|Group Census ID|reference| |18| | |
|`GroupClassId`|Group Class ID|reference| |18| | |
|`Id`|Group Census Member ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsOptOutAllPlans`|Is Opt-out All Plans|boolean| | | | |
|`IsPortalUser`|Is Portal User|boolean| | | | |
|`JoinDate`|Join Date|date| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Lastname`|Last Name|string| |50| | |
|`Latitude`|Latitude|double| | |18|15|
|`Longitude`|Longitude|double| | |18|15|
|`MemberKey`|Member Key|string| |50| | |
|`MemberType`|Member Type|picklist| |40| | |
|`Name`|Name|string| |255| | |
|`OptOutPlanTypes`|Opt-out Plan Types|multipicklist| |4099|0| |
|`OverrideTypeConfiguration`|Override Type Configuration|picklist| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PhoneNumber`|Phone Number|phone| |40| | |
|`PolicyStartDate`|Policy Start Date|date| | | | |
|`PostalCode`|Postal Code|string| |20| | |
|`PrimaryGroupCensusMemberId`|Group Census Member ID|reference| |18| | |
|`PrimaryMemberCategory`|Primary Member Category|picklist| |40| | |
|`PrimaryMemberSource`|Primary Member Source|string| |255| | |
|`RelationshipToPrimaryMember`|Relationship to Primary Member|picklist| |40| | |
|`SmokerStatus`|Smoker Status|picklist| |40| | |
|`SourceSystemIdentifier`|Source System Identifier|string| |255| | |
|`State`|State|string| |80| | |
|`Status`|Status|picklist| |255| | |
|`Street`|Street|textarea| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## GroupCensusMemberFeed

Feed tracking for GroupCensusMember.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Feed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BestCommentId`|Best Comment ID|reference| |18| | |
|`Body`|Body|textarea| |10000| | |
|`CommentCount`|Comment Count|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Feed Item ID|id| |18| | |
|`InsertedById`|InsertedBy ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRichText`|Is Rich Text|boolean| | | | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LikeCount`|Like Count|int|9| | | |
|`LinkUrl`|Link URL|url| |1000| | |
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |

## GroupCensusMemberHistory

History for tracked fields of GroupCensusMember.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`GroupCensusMemberId`|Group Census Member ID|reference| |18| | |
|`Id`|Group Census Member History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## GroupCensusMemberShare

Sharing for GroupCensusMember.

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

