---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 534c0c3d0acee11a91216463952e4cd78609215c6be66d13ec4f71d0e89c1d58
title: CareProviderAdverseAction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-careprovideradverseaction.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-careprovideradverseaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b1c57680eccff1ed2368b30f98e5d15501708ab43ce455abe09ac4b52d1d065d
products:
  - Salesforce Platform
---

# CareProviderAdverseAction

Captures adverse actions against the provider, such as malpractice lawsuits or revoked licenses.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see CareProviderAdverseAction in the *Agentforce Health Developer Guide*, *Agentforce Life Sciences Developer Guide*, and *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`AccreditationId`|Accreditation ID|reference| |18| | |
|`ActionIssueDate`|Action Issue Date|date| | | | |
|`ActionType`|Type|picklist| |40| | |
|`BoardCertificationId`|Board Certification ID|reference| |18| | |
|`BusinessLicenseId`|Business License ID|reference| |18| | |
|`CaseNumber`|Case Number|string| |255| | |
|`CourtSentence`|Court Sentence|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|string| |255| | |
|`EffectiveFrom`|Effective From|date| | | | |
|`EffectiveTo`|Effective To|date| | | | |
|`HealthcareProviderId`|Healthcare Provider ID|reference| |18| | |
|`Id`|Care Provider Adverse Action ID|id| |18| | |
|`IncidentDate`|Incident Date|date| | | | |
|`IncidentReportedDate`|Incident Reported Date|date| | | | |
|`InsurancePolicyNumber`|Insurance Policy Number|string| |255| | |
|`InsuranceProviderName`|Insurance Provider Name|string| |255| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Jurisdiction`|Jurisdiction|string| |255| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PenaltyAmount`|Penalty Amount|currency| | |18|2|
|`PractitionerId`|Contact ID|reference| |18| | |
|`RegulatoryBody`|Regulatory Body|string| |255| | |
|`RegulatoryBodyType`|Regulatory Body Type|picklist| |40| | |
|`ReportingEntity`|Reporting Entity|string| |255| | |
|`SourceSystem`|Source System|string| |64| | |
|`SourceSystemIdentifier`|Source System Identifier|string| |255| | |
|`Status`|Status|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## CareProviderAdverseActionFeed

Feed tracking for CareProviderAdverseAction.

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

## CareProviderAdverseActionHistory

History for tracked fields of CareProviderAdverseAction.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CareProviderAdverseActionId`|Care Provider Adverse Action ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Care Provider Adverse Action History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## CareProviderAdverseActionShare

Sharing for CareProviderAdverseAction.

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

