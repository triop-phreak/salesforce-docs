---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dbf25e3dc79d2246c4b63ac3f8652cf3572772258449c756a9449e35990f89f7
title: InsurancePolicyParticipant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-insurancepolicyparticipant.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-insurancepolicyparticipant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 28163b4179b8b5385128e0b9d6c43048e359913a1ac396069ae635828f099196
products:
  - Salesforce Platform
---

# InsurancePolicyParticipant

A junction object that associates the InsurancePolicy object with the Account object. This object represents the participants of an insurance policy. Insurance policy participants include policy owners and beneficiaries.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see InsurancePolicyParticipant in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BeneficiarySharePercentage`|Beneficiary Share Percentage|percent| | |3|0|
|`BillingTreatmentId`|Billing Treatment ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EffectiveDate`|Effective Date|datetime| | | | |
|`EffectiveFromDate`|Effective From Date|date| | | | |
|`EffectiveToDate`|Effective To Date|date| | | | |
|`EmployeeContribution`|Employee Contribution|currency| | |18|2|
|`EmployerContribution`|Employer Contribution|currency| | |18|2|
|`ExpirationDate`|Expiration Date|datetime| | | | |
|`GroupClassId`|Group Class ID|reference| |18| | |
|`Id`|Insurance Policy Participant ID|id| |18| | |
|`InsurancePolicyId`|Insurance Policy ID|reference| |18| | |
|`IsActiveParticipant`|Active Participant|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsMinorBeneficiary`|Minor Beneficiary|boolean| | | | |
|`IsPolicyholder`|Policy holder|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LegalGuardianId`|Account ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`OriginalParticipantId`|Insurance Policy Participant ID|reference| |18| | |
|`ParticipantCode`|Participant Code|string| |255| | |
|`ParticipantName`|Participant Name|string| |255| | |
|`PrimaryParticipantAccountId`|Account ID|reference| |18| | |
|`PrimaryParticipantContactId`|Contact ID|reference| |18| | |
|`PriorParticipantId`|Insurance Policy Participant ID|reference| |18| | |
|`ProductId`|Product ID|reference| |18| | |
|`ProductSellingModelId`|Product Selling Model ID|reference| |18| | |
|`RelatedInsPolicyParticipantId`|Insurance Policy Participant ID|reference| |18| | |
|`RelatedParticipantAccountId`|Account ID|reference| |18| | |
|`RelatedParticipantContactId`|Contact ID|reference| |18| | |
|`RelationshipToInsured`|Relationship to Insured|picklist| |40| | |
|`Role`|Role|multipicklist| |4099|0| |
|`SourceParticipantId`|Source Participant ID|reference| |18| | |
|`SourceSystem`|Source System|string| |255| | |
|`SourceSystemIdentifier`|Source System ID|string| |255| | |
|`StandardCommissionAmount`|Standard Commission|currency| | |18|2|
|`StandardFeeAmount`|Standard Fee|currency| | |18|2|
|`StandardPremiumAmount`|Standard Premium|currency| | |18|2|
|`StandardTaxAmount`|Standard Tax|currency| | |18|2|
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TermCommissionAmount`|Term Commission|currency| | |18|2|
|`TermFeeAmount`|Term Fee|currency| | |18|2|
|`TermPremiumAmount`|Term Premium|currency| | |18|2|
|`TermTaxAmount`|Term Tax|currency| | |18|2|
|`TotalStandardAmount`|Total Standard Amount|currency| | |18|2|
|`TotalTermAmount`|Total Term Amount|currency| | |18|2|

## InsurancePolicyParticipantFeed

Feed tracking for InsurancePolicyParticipant.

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

## InsurancePolicyParticipantHistory

History for tracked fields of InsurancePolicyParticipant.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Insurance Policy Participant History ID|id| |18| | |
|`InsurancePolicyParticipantId`|Insurance Policy Participant ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

