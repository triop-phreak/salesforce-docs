---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 02dad8421b3483d100152ec89bdd7b49b9aff5f89e07b0ae288d41fd78d09893
title: DebitMemo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-debitmemo.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-debitmemo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f13e611a9cba8674fba185d4623806f43472b40e48ccf94c7fb8b179a2b67efc
products:
  - Salesforce Platform
---

# DebitMemo

Represents the document used to charge an additional amount to a buyer by a seller. An invoice is generated for the debit memo in the next invoice run. This object is available in API version 65.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see DebitMemo in the *Billing Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`CorpCrcyCnvTotAmt`|Corporate Currency Converted Total Amount|double| | |18|6|
|`CorpCrcyCnvTotChargeAmt`|Corporate Currency Converted Total Charge Amount|double| | |18|6|
|`CorporateCurrencyCvsnDate`|Corporate Currency Conversion Date|date| | | | |
|`CorporateCurrencyCvsnRate`|Corporate Currency Conversion Rate|double| | |18|10|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|string| |255| | |
|`DocumentNumber`|Name|string| |255| | |
|`FuncCrcyCnvTotAmt`|Functional Currency Converted Total Amount|double| | |18|6|
|`FuncCrcyCnvTotChargeAmt`|Functional Currency Converted Total Charge Amount|double| | |18|6|
|`FunctionalCurrencyCvsnDate`|Functional Currency Conversion Date|date| | | | |
|`FunctionalCurrencyCvsnRate`|Functional Currency Conversion Rate|double| | |18|10|
|`Id`|Debit Memo ID|id| |18| | |
|`InvoiceBatchRunId`|Invoice Batch Run ID|reference| |18| | |
|`InvoiceGenerationStatus`|Invoice Generation Status|picklist| |255| | |
|`InvoiceMatchingRefKeyId`|Invoice Matching Reference Key ID|reference| |18| | |
|`InvoiceMatchingRefName`|Invoice Matching Reference Name|string| |255| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsManuallyProcessed`|Manually Processed|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LegalEntityId`|Legal Entity ID|reference| |18| | |
|`NextBillingDate`|Next Billing Date|date| | | | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PostedDate`|Posted Date|date| | | | |
|`ReasonCode`|Reason Code|picklist| |40| | |
|`ReferenceRecordId`|Reference Record ID|reference| |18| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalAmount`|Total Amount|currency| | |18|2|
|`TotalChargeAmount`|Total Charge Amount|currency| | |18|2|
|`TotalTaxAmount`|Total Tax Amount|currency| | |18|2|

## DebitMemoHistory

History for tracked fields of DebitMemo.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`DebitMemoId`|Debit Memo ID|reference| |18| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Debit Memo History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## DebitMemoShare

Sharing for DebitMemo.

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

