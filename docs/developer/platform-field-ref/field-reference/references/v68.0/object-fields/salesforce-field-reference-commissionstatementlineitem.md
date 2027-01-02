---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8457d57d28268b699cc16c7f7b166163c2f3c8113889ba375defa99cf9cca66b
title: CommissionStatementLineItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-commissionstatementlineitem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-commissionstatementlineitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6c963421c6b6544803c8ef5c8d9533257e4702965e5efb862e19072664d1142f
products:
  - Salesforce Platform
---

# CommissionStatementLineItem

Represents commission information associated with a service or an item. This object is available in API version 61 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see CommissionStatementLineItem in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApplyToDate`|Apply To Date|date| | | | |
|`BasisAmount`|Basis Amount|currency| | |18|2|
|`CarrierAccountName`|Carrier Account Name|string| |255| | |
|`ClientAccountName`|Client Account Name|string| |255| | |
|`CommissionAmount`|Commission Amount|currency| | |18|2|
|`CommissionPercent`|Commission Percent|percent| | |3|0|
|`CommissionStatementId`|Commission Statement ID|reference| |18| | |
|`CommissionType`|Commission Type|picklist| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ExternalIdentifier`|External Identifier|string| |255| | |
|`FailureMessage`|Failure Message|string| |255| | |
|`Id`|Commission Statement Line Item ID|id| |18| | |
|`InsurancePolicyEffectiveDate`|Insurance Policy Effective Date|date| | | | |
|`InsurancePolicyExpirationDate`|Insurance Policy Expiration Date|date| | | | |
|`InsurancePolicyNumber`|Insurance Policy Number|string| |255| | |
|`InsurancePolicyRenewalDate`|Insurance Policy Renewal Date|date| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LineOfBusiness`|Line Of Business|picklist| |40| | |
|`LineOfCoverage`|Line Of Coverage|picklist| |40| | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ReferenceRecordId`|Reference Record ID|reference| |18| | |
|`Status`|Status|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TransactionDate`|Transaction Date|date| | | | |
|`TransactionType`|Transaction Type|picklist| |40| | |

## CommissionStatementLineItemHistory

History for tracked fields of CommissionStatementLineItem.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CommissionStatementLineItemId`|Commission Statement Line Item ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Commission Statement Line Item History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## CommissionStatementLineItemShare

Sharing for CommissionStatementLineItem.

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

