---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 54e3613cd9fa45a9cd1a4568ca4aa9a32a928ee7854318a3351b8621cb6ed6dd
title: DisputeItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-disputeitem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-disputeitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cf2847af5ef12e6a2ace5bfacf2584711fac7d04bd3ad5877a4e73241d1eb0c9
products:
  - Salesforce Platform
---

# DisputeItem

Represents a transaction that’s being disputed. This object is available in API version 59.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see DisputeItem in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AcquirerReferenceNumber`|Acquirer Reference Number|string| |255| | |
|`ApprovedAmount`|Approved Amount|currency| | |18|2|
|`CardBrand`|Card Brand|picklist| |40| | |
|`CardLastFourDigit`|Card Last Four Digit|string| |255| | |
|`CardSixDigitBin`|Card Six Digit BIN|string| |255| | |
|`CardType`|Card Type|picklist| |255| | |
|`CaseClaimIdentifier`|Case Claim Identifier|string| |255| | |
|`ClaimIdentifier`|Claim Identifier|string| |255| | |
|`ClearingMerchantName`|Clearing Merchant Name|string| |255| | |
|`ClearingTrxnAmountLocal`|Clearing Transaction Amount Local|double| | |18|0|
|`ClearingTrxnAmtLocalCrcy`|Clearing Transaction Amount Local Currency|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DisputeId`|Dispute ID|reference| |18| | |
|`DisputedAmount`|Disputed Amount|currency| | |18|2|
|`EnrichmentProvider`|Enrichment Provider|picklist| |40| | |
|`FundFlowDirection`|Fund Flow Direction|picklist| |40| | |
|`Id`|Dispute Item ID|id| |18| | |
|`InvoiceLineId`|Invoice Line ID|reference| |18| | |
|`IsCardPresent`|Card Present|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MerchantAddress`|Merchant Address|address| | | | |
|`MerchantCategory`|Merchant Category|string| |255| | |
|`MerchantCity`|Merchant City|string| |40| | |
|`MerchantCountry`|Merchant Country|string| |80| | |
|`MerchantDescription`|Merchant Description|string| |255| | |
|`MerchantDetails`|Merchant Details|textarea| |131072| | |
|`MerchantGeocodeAccuracy`|Merchant Geocode Accuracy|picklist| |40| | |
|`MerchantLatitude`|Merchant Latitude|double| | |18|15|
|`MerchantLogoUrl`|Merchant Logo URL|url| |255| | |
|`MerchantLongitude`|Merchant Longitude|double| | |18|15|
|`MerchantName`|Merchant Name|string| |255| | |
|`MerchantPostalCode`|Merchant Postal Code|string| |20| | |
|`MerchantState`|Merchant State|string| |80| | |
|`MerchantStreet`|Merchant Street|textarea| |255| | |
|`MerchantUrl`|Merchant URL|url| |255| | |
|`Name`|Name|string| |255| | |
|`PaymentNetwork`|Payment Network|picklist| |255| | |
|`PaymentNetworkCaseType`|Payment Network Case Type|picklist| |255| | |
|`PaymentNetworkFraudCategory`|Payment Network Fraud Category|picklist| |255| | |
|`PaymentNetworkFraudRptIdentifier`|Payment Network Fraud Report Identifier|string| |255| | |
|`PaymentNetworkFraudType`|Payment Network Fraud Type|picklist| |255| | |
|`PaymentNtwkTrxnIdentifier`|Payment Network Transaction Identifier|string| |255| | |
|`ProvisionalCreditApproverId`|User ID|reference| |18| | |
|`ReceiverBin`|Receiver BIN|string| |255| | |
|`SenderBin`|Sender BIN|string| |255| | |
|`Status`|Status|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TransactionAmount`|Transaction Amount|currency| | |18|2|
|`TransactionCode`|Transaction Code|string| |255| | |
|`TransactionCurrencyCode`|Transaction Currency Code|string| |255| | |
|`TransactionDataSource`|Transaction Data Source|picklist| |255| | |
|`TransactionDate`|Transaction Date|date| | | | |
|`TransactionDescription`|Transaction Description|textarea| |255| | |
|`TransactionDetails`|Transaction Details|textarea| |131072| | |
|`TransactionGroupIdentifier`|Transaction Group Identifier|string| |255| | |
|`TransactionIdentifier`|Transaction ID|string| |255| | |
|`TransactionSearchExtdResult`|Transaction Search Extended Result|textarea| |131072| | |
|`TransactionsApiSearchResult`|Transactions API Search Result|string| |255| | |
|`TrxnApiAuthorizationResult`|Transactions API Authorization Result|textarea| |131072| | |
|`TrxnApiClrAndStlResult`|Transactions API Clearing And Settlement Result|textarea| |131072| | |
|`TrxnAuthorizationIdentifier`|Transaction Authorization Identifier|string| |255| | |
|`TrxnClearingIdentifier`|Transaction Clearing Identifier|string| |255| | |
|`ValidationOutcome`|Validation Outcome|picklist| |40| | |
|`ValidationOutcomeReason`|Validation Outcome Reason|string| |255| | |

## DisputeItemHistory

History for tracked fields of DisputeItem.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`DisputeItemId`|Dispute Item ID|reference| |18| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Dispute Item History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

