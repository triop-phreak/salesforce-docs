---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3b3bd310a4339e4a04746106c5a8db81993c369fd1000598e7f3fb1c3f8581dd
title: Individual
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-individual.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-individual.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 476fd67abed2c3a54d237d51dec741be083fe7241c0b8b9a7e30fb34791170a1
products:
  - Salesforce Platform
---

# Individual

Represents a customer’s data privacy and protection preferences. Data privacy records based on the Individual object store your customers’ preferences. Data privacy records are associated with related leads, contacts, person accounts, and users. This object is available in API version 42.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [Individual](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_individual.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BirthDate`|Birth Date|date| | | | |
|`CanStorePiiElsewhere`|OK to Store PII Data Elsewhere|boolean| | | | |
|`ChildrenCount`|Number of Children|int|9| | | |
|`ConsumerCreditScore`|Consumer Credit Score|int|9| | | |
|`ConsumerCreditScoreProviderName`|Consumer Credit Score Provider Name|string| |255| | |
|`ConvictionsCount`|Conviction Count|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeathDate`|Death Date|date| | | | |
|`FirstName`|First Name|string| |40| | |
|`HasOptedOutGeoTracking`|Block Geolocation Tracking|boolean| | | | |
|`HasOptedOutProcessing`|Don't Process|boolean| | | | |
|`HasOptedOutProfiling`|Don't Profile|boolean| | | | |
|`HasOptedOutSolicit`|Don't Market|boolean| | | | |
|`HasOptedOutTracking`|Don't Track|boolean| | | | |
|`Id`|Individual ID|id| |18| | |
|`IndividualsAge`|Individual's Age|picklist| |255| | |
|`InfluencerRating`|Influencer Rating|int|9| | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsHomeOwner`|Is Homeowner|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastName`|Last Name|string| |80| | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MasterRecordId`|Master Record ID|reference| |18| | |
|`MilitaryService`|Military Service|picklist| |255| | |
|`Name`|Name|string| |121| | |
|`Occupation`|Occupation|string| |150| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`Salutation`|Salutation|picklist| |40| | |
|`SendIndividualData`|Export Individual's Data|boolean| | | | |
|`ShouldForget`|Forget this Individual|boolean| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Website`|Website|url| |255| | |

## IndividualHistory

Represents the history of changes to values in the fields of a data privacy record, based on the Individual object. This object is available in versions 42.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [IndividualHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_individualhistory.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Individual History ID|id| |18| | |
|`IndividualId`|Individual ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## IndividualShare

Represents a list of access levels to a data privacy record along with an explanation of the access level. For example, if you have access to a record because you own it, the IndividualAccessLevel is All and RowCause is Owner. This object is available in API version 42.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [IndividualShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_individualshare.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Id`|Individual Share ID|id| |18| | |
|`IndividualAccessLevel`|Individual Access Level|picklist| |40| | |
|`IndividualId`|Individual ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`RowCause`|Apex Sharing Reason ID|picklist| |40| | |
|`UserOrGroupId`|User/Group ID|reference| |18| | |

