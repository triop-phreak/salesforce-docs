---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9f169af7678e53d8e958603b65de0d65cef7b30da07207a49369d516ea83fee0
title: PercentileBsdCareFeeAgreement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-percentilebsdcarefeeagreement.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-percentilebsdcarefeeagreement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cd0f02c462a34e4caafb8f2cbb1dfa13adf03c36ccfa16996f07e669abe9548e
products:
  - Salesforce Platform
---

# PercentileBsdCareFeeAgreement

Specifies the payment terms for contracts of Percentile Based Care Fee Agreement. This object is available in API version 54.0 and later with the Provider Network Management permission set license.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see PercentileBsdCareFeeAgreement in the *Agentforce Health Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BracketInformation`|Bracket Information|string| |100| | |
|`ContractPaymentAgreementId`|ContractPaymentAgreement ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`FifthBracketPrice`|Fifth Bracket Price|currency| | |18|0|
|`FirstBracketPrice`|First Bracket Price|currency| | |18|0|
|`FourthBracketPrice`|Fourth Bracket Price|currency| | |18|0|
|`Id`|Percentile Based Care Fee Agreement ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`ProcedureCodeDescription`|Procedure Code Description|string| |100| | |
|`ProcedureCodeId`|Code Set Bundle ID|reference| |18| | |
|`RelativeValueUnit`|Relative Value Unit|double| | |18|0|
|`SecondBracketPrice`|Second Bracket Price|currency| | |18|0|
|`StandardPrice`|Standard Price|currency| | |18|0|
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`ThirdBracketPrice`|Third Bracket Price|currency| | |18|0|

## PercentileBsdCareFeeAgreementFeed

Feed tracking for PercentileBsdCareFeeAgreement.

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

## PercentileBsdCareFeeAgreementHistory

History for tracked fields of PercentileBsdCareFeeAgreement.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Percentile Based Care Fee Agreement History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`PercentileBsdCareFeeAgreementId`|Percentile Based Care Fee Agreement ID|reference| |18| | |

