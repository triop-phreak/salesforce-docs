---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dedae75446868619efef16de64e9ad6e5bb5ff51510c0c7a0d4289788c5a3c22
title: BusinessLicense
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-businesslicense.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-businesslicense.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 776a59aca9e794814e822e189abc8a1658896f14cd1d34ac35be85389c1ed528
products:
  - Salesforce Platform
---

# BusinessLicense

Represents an authorization issued by a regulatory agency. The authorization can be granted to an organization, a contact, or a specific user.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see BusinessLicense in the *Agentforce Health Developer Guide*, *Agentforce Life Sciences Developer Guide*, *Developer Guide*, *Emergency Response Management Object Reference*, *Emergency Response Management for Public Health Developer Guide*, and *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`ApplicationFormId`|Application Form ID|reference| |18| | |
|`BusinessTypeId`|Business Type ID|reference| |18| | |
|`ComplianceScope`|Compliance Scope|picklist| |255| | |
|`ContactId`|Contact ID|reference| |18| | |
|`ContactPointAddressId`|Contact Point Address ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|string| |255| | |
|`HealthcareProviderId`|Healthcare Provider ID|reference| |18| | |
|`Id`|Business License ID|id| |18| | |
|`Identifier`|Identifier|string| |255| | |
|`IsActive`|Is Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsPrimaryLicense`|Primary license|boolean| | | | |
|`IssueDate`|Issue Date|date| | | | |
|`Issuer`|Issuer|string| |255| | |
|`JurisdictionCountry`|Jurisdiction Country|string| |255| | |
|`JurisdictionOther`|Jurisdiction Other|string| |255| | |
|`JurisdictionState`|Jurisdiction State|string| |255| | |
|`JurisdictionType`|Jurisdiction Type|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LicenseClass`|License Class|picklist| |40| | |
|`LicenseNumber`|License Number|string| |255| | |
|`LineOfAuthority`|Line Of Authority|picklist| |40| | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PeriodEnd`|Period End|datetime| | | | |
|`PeriodStart`|Period Start|datetime| | | | |
|`RegulatoryAuthorizationTypeId`|Regulatory Authorization Type ID|reference| |18| | |
|`ResidenceStatus`|Residence Status|picklist| |40| | |
|`SourceSystemUpdateDate`|Source System Updated Date|date| | | | |
|`Status`|Status|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UserId`|User ID|reference| |18| | |
|`VerificationStatus`|Verification Status|picklist| |40| | |
|`VerifiedDate`|Verified On|date| | | | |

## BusinessLicenseFeed

Feed tracking for BusinessLicense.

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

## BusinessLicenseHistory

History for tracked fields of BusinessLicense.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BusinessLicenseId`|Business License ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Business License History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## BusinessLicenseShare

Sharing for BusinessLicense.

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

