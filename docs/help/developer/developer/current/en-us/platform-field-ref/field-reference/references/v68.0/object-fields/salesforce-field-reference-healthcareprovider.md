---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e79e09e990aa3d87a4dfe768ec60f12cc469d2d2847031fab06b7554262a654e
title: HealthcareProvider
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-healthcareprovider.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-healthcareprovider.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a3187f6c12627e91a30911ea6050b2a9d518dc2204b719286dbdc9db20d92d7
products:
  - Salesforce Platform
---

# HealthcareProvider

Represents business-level details about the provider organization or the practitioner.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see HealthcareProvider in the *Agentforce Health Developer Guide*, *Agentforce Life Sciences Developer Guide*, and *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`CaqhIdentifier`|CAQH Identifier|string| |80| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CustomRank__c`|CustomRank|string| |2| | |
|`DataPyTag__c`|DataPyTag|double| | |4|1|
|`Description`|Description|textarea| |255| | |
|`EffectiveFrom`|Effective From|date| | | | |
|`EffectiveTo`|Effective To|date| | | | |
|`EhrSystem`|EHR System|textarea| |32000| | |
|`HasCarrierContract`|Use CMS MA Contract Amendment|boolean| | | | |
|`Id`|Healthcare Provider ID|id| |18| | |
|`InitialStartDate`|Initial Start Date|date| | | | |
|`IsActive`|Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsNotSearchable`|Exclude from search|boolean| | | | |
|`IsPrivacyLawEnabled`|Privacy Law Enabled|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Healthcare Provider Name|string| |255| | |
|`OperatingCountryCode`|Operating Country Code|picklist| |40| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PractitionerId`|Contact ID|reference| |18| | |
|`ProfessionalTitle`|Professional Title|picklist| |40| | |
|`ProviderClass`|Provider Class|picklist| |40| | |
|`ProviderPhotoId`|Content Document ID|reference| |18| | |
|`ProviderType`|Provider Type|picklist| |40| | |
|`ReferredByContactId`|Contact ID|reference| |18| | |
|`RelatedUserId`|User ID|reference| |18| | |
|`SourceSystem`|Source System|string| |64| | |
|`SourceSystemIdentifier`|Source System Identifier|string| |255| | |
|`SourceSystemModifiedDate`|Source System Modified Date|date| | | | |
|`Status`|Status|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TerminationDate`|Termination Date|date| | | | |
|`TerminationReason`|Termination Reason|string| |255| | |
|`TotalLicensedBeds`|Total Licensed Beds|int|7| | | |

## HealthcareProviderFeed

Feed tracking for HealthcareProvider.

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

## HealthcareProviderHistory

History for tracked fields of HealthcareProvider.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`HealthcareProviderId`|Healthcare Provider ID|reference| |18| | |
|`Id`|Healthcare Provider History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## HealthcareProviderShare

Sharing for HealthcareProvider.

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

