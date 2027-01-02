---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db7b4624d90eca1271bd9f791bc9b0ad2a016f5233ee7dab69d2487a03518ac9
title: BusinessProfile
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-businessprofile.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-businessprofile.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6bbf5f83ace4ad1f4dcf2394ea22b26807059760783f64e4581a5339905102fa
products:
  - Salesforce Platform
---

# BusinessProfile

Represents details about the business on the license or permit application. This object is available in API version 49.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see BusinessProfile in the *Developer Guide*, *Education Cloud Developer Guide*, *Emergency Response Management Object Reference*, and *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`BusinessOperatingName`|Business Operating Name|string| |255| | |
|`BusinessPartnerCode`|Business Partner Code|string| |255| | |
|`BusinessPartnerRegisteredName`|Business Partner Registered Name|string| |255| | |
|`BusinessPartnerType`|Business Partner Type|picklist| |40| | |
|`BusinessStructure`|Business Structure|picklist| |40| | |
|`BusinessTaxIdentifier`|Business Tax Identifier|string| |255| | |
|`ConsecWorkersCompCoverage`|Consecutive Years of Workers' Compensation Coverage|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CreditTypesUsed`|Credit Types Used|int|9| | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`ExternalReferenceNumber`|External Reference Number|string| |255| | |
|`HasDishonoredPolicies`|Dishonored Policies|boolean| | | | |
|`HasSufferedBankruptcy`|Suffered Bankruptcy|boolean| | | | |
|`HasUncorrectedSafetyViolations`|Uncorrected Safety Violations|boolean| | | | |
|`Id`|Business Profile ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`RegionName`|Region Name|picklist| |40| | |
|`ServiceTerritoryId`|Territory ID|reference| |18| | |
|`ServiceType`|Service Type|multipicklist| |4099|0| |
|`SourceSystem`|Source System|string| |255| | |
|`SourceSystemIdentifier`|Source System Identifier|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`WorkersCompClaims`|Workers' Compensation Claims|int|9| | | |
|`WorkersCompMedicalClaims`|Workers' Compensation Medical Claims|int|9| | | |

## BusinessProfileFeed

Feed tracking for BusinessProfile.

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

## BusinessProfileHistory

History for tracked fields of BusinessProfile.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BusinessProfileId`|Business Profile ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Business Profile History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

