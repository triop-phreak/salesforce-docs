---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7d86aa938e4655cac7e7cadf777be57ef61d26f700ecb6c50333e7641331c210
title: HealthcarePractitionerFacility
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-healthcarepractitionerfacility.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-healthcarepractitionerfacility.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7a7dc1f07d95a8d501f10e798a7368aad810c7b0e722729de9d3c68e22257e67
products:
  - Salesforce Platform
---

# HealthcarePractitionerFacility

Represents the different locations in which a practitioner provides services.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see HealthcarePractitionerFacility in the *Agentforce Health Developer Guide*, *Agentforce Life Sciences Developer Guide*, and *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`AvailabilityExceptions`|Availability Exceptions|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataPyTag__c`|DataPyTag|double| | |4|1|
|`EffectiveFrom`|Effective From|date| | | | |
|`EffectiveTo`|Effective To|date| | | | |
|`GenderRestriction`|Gender Restriction|picklist| |40| | |
|`Has24x7Service`|24x7 Support|boolean| | | | |
|`HealthcareFacilityId`|Healthcare Facility ID|reference| |18| | |
|`HealthcareProviderId`|Healthcare Provider ID|reference| |18| | |
|`HighestValidAge`|Highest Valid Age|int|3| | | |
|`Id`|Healthcare Practitioner Facility ID|id| |18| | |
|`InitialStartDate`|Initial Start Date|date| | | | |
|`IsActive`|Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsDirectoryPrint`|Directory Print Indicator|boolean| | | | |
|`IsPrimaryCarePhysician`|Primary Care Physician|boolean| | | | |
|`IsPrimaryFacility`|Primary Facility|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LowestValidAge`|Lowest Valid Age|int|3| | | |
|`Name`|Practitioner Facility Name|string| |255| | |
|`OperatingHoursId`|Operating Hour ID|reference| |18| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PractitionerId`|Contact ID|reference| |18| | |
|`ServiceTerritoryMemberId`|Resource Territory ID|reference| |18| | |
|`SourceSystem`|Source System|string| |64| | |
|`SourceSystemIdentifier`|Source System Identifier|string| |255| | |
|`SsaCountyCode`|SSA/County Code|string| |10| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TerminationDate`|Termination Date|date| | | | |
|`TerminationReason`|Termination Reason|picklist| |40| | |
|`TerminationRequestedById`|User ID|reference| |18| | |

## HealthcarePractitionerFacilityFeed

Feed tracking for HealthcarePractitionerFacility.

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
|`NetworkScope`|Network Scope|picklist| |40| | |
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |
|`Visibility`|Visibility|picklist| |40| | |

## HealthcarePractitionerFacilityHistory

History for tracked fields of HealthcarePractitionerFacility.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`HealthcarePractitionerFacilityId`|Healthcare Practitioner Facility ID|reference| |18| | |
|`Id`|Healthcare Practitioner Facility History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## HealthcarePractitionerFacilityShare

Sharing for HealthcarePractitionerFacility.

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

