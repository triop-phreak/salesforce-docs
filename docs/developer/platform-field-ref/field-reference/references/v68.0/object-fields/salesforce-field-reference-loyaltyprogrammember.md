---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: beda92e811d1687193b2e6c9dd565c43c57b0b27c214c3965eecb82c43eff023
title: LoyaltyProgramMember
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-loyaltyprogrammember.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-loyaltyprogrammember.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f1cdc41a18b041c2b22722e316053880cba724da69a632affe7de7035eda0543
products:
  - Salesforce Platform
---

# LoyaltyProgramMember

Represents information about member who belongs to a loyalty program. The member can be individual or corporate type. This object is available in API version 51.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see LoyaltyProgramMember in the *Loyalty Management Developer Guide* and *Referral Marketing Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`CanReceivePartnerPromotions`|Receive Partner Promotion|boolean| | | | |
|`CanReceivePromotions`|Receive Promotion|boolean| | | | |
|`ContactId`|Contact ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`EnrollmentChannel`|Enrollment Channel|picklist| |255| | |
|`EnrollmentDate`|Enrollment Date|date| | | | |
|`GroupCreatedByMemberId`|Loyalty Program Member ID|reference| |18| | |
|`GroupName`|Group Name|string| |80| | |
|`Id`|Loyalty Program Member ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsEligibleForTierAssessment`|Eligible For Tier Assessment|boolean| | | | |
|`LastActivityDate`|Last Activity Date|date| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MemberStatus`|Member Status|picklist| |40| | |
|`MemberType`|Member Type|picklist| |255| | |
|`MembershipEndDate`|Membership End Date|date| | | | |
|`MembershipLastRenewalDate`|Membership Last Renewal Date|date| | | | |
|`MembershipNumber`|Membership Number|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PreviousActivityDate`|Previous Activity Date|date| | | | |
|`ProgramId`|Loyalty Program ID|reference| |18| | |
|`ReferralCode`|Referral Code|string| |255| | |
|`ReferredById`|Referred By ID|reference| |18| | |
|`RelatedCorporateMembershipId`|Associated Corporate Membership ID|reference| |18| | |
|`StatementFrequency`|Statement Frequency|picklist| |255| | |
|`StatementLastGeneratedDate`|Statement Last Generated Date|datetime| | | | |
|`StatementMethod`|Statement Method|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## LoyaltyProgramMemberFeed

Feed tracking for LoyaltyProgramMember.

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

## LoyaltyProgramMemberHistory

History for tracked fields of LoyaltyProgramMember.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Loyalty Program Member History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LoyaltyProgramMemberId`|Loyalty Program Member ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## LoyaltyProgramMemberShare

Sharing for LoyaltyProgramMember.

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

