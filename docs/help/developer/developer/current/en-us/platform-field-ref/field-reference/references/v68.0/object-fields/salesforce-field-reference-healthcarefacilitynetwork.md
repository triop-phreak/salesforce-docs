---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8d2d41e530bb7fa6c7f80b99a709b52679c74115ab52143f4cef36855f6feaa8
title: HealthcareFacilityNetwork
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-healthcarefacilitynetwork.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-healthcarefacilitynetwork.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 067d4d17de53222fd0a40afde579fa33bc92efb2036d7f1ceb940c6e3871cf8a
products:
  - Salesforce Platform
---

# HealthcareFacilityNetwork

Represents a junction object identifying the insurance network that a location or business entity is a part of. Network participation records are also stored in this object.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see HealthcareFacilityNetwork in the *Agentforce Health Developer Guide* and *Agentforce Life Sciences Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |32000| | |
|`EffectiveFrom`|Effective From|date| | | | |
|`EffectiveTo`|Effective To|date| | | | |
|`GenderRestriction`|Gender Restriction|picklist| |40| | |
|`HealthcareFacilityId`|Healthcare Facility ID|reference| |18| | |
|`HealthcareProviderId`|Healthcare Provider ID|reference| |18| | |
|`HighestValidAge`|Highest Valid Age|int|3| | | |
|`Id`|Healthcare Facility Network ID|id| |18| | |
|`IsActive`|Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LowestValidAge`|Lowest Valid Age|int|3| | | |
|`Name`|Facility Network Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PanelLimit`|Panel Limit|double| | |18|0|
|`PanelStatus`|Panel Status|picklist| |40| | |
|`PayerNetworkId`|Healthcare Payer Network ID|reference| |18| | |
|`PractitionerFacilityId`|Healthcare Practitioner Facility ID|reference| |18| | |
|`PractitionerId`|Contact ID|reference| |18| | |
|`ProviderNetworkContractId`|Provider Network Contract ID|reference| |18| | |
|`ProviderNetworkTierId`|Provider Network Tier ID|reference| |18| | |
|`SourceSystem`|Source System|string| |64| | |
|`SourceSystemIdentifier`|Source System Identifier|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## HealthcareFacilityNetworkFeed

Feed tracking for HealthcareFacilityNetwork.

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

## HealthcareFacilityNetworkHistory

History for tracked fields of HealthcareFacilityNetwork.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`HealthcareFacilityNetworkId`|Healthcare Facility Network ID|reference| |18| | |
|`Id`|Healthcare Facility Network History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## HealthcareFacilityNetworkShare

Sharing for HealthcareFacilityNetwork.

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

