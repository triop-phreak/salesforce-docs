---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f1d0526f13b1787911ebf2f486ccbdbb422c8d5a5f91a85bde82dc3c96fca528
title: CreditMemo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-creditmemo.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-creditmemo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 50a92a8d92c114226742ec641577307c5eaaa0640cea3b3000044137097e6440
products:
  - Salesforce Platform
---

# CreditMemo

Represents a document that is used to reduce the amount that a buyer owes a seller under the terms of an earlier invoice. This object is available in API version 48.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [CreditMemo](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_creditmemo.htm) in the *Billing Guide* and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Balance`|Balance|currency| | |18|2|
|`BillToContactId`|Contact ID|reference| |18| | |
|`BillingAccountId`|Account ID|reference| |18| | |
|`BillingProfileId`|Billing Account ID|reference| |18| | |
|`Category`|Category|picklist| |255| | |
|`CorpCrcyCnvTotAmtWithTax`|Corporate Currency Converted Total Amount With Tax|double| | |18|6|
|`CorporateCurrencyCvsnDate`|Corporate Currency Conversion Date|date| | | | |
|`CorporateCurrencyCvsnRate`|Corporate Currency Conversion Rate|double| | |18|10|
|`CorporateCurrencyIsoCode`|Corporate Currency ISO Code|string| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CreationMode`|Creation Mode|picklist| |255| | |
|`CreditDate`|Credit Date|date| | | | |
|`CreditMemoLockedDateTime`|Credit Memo Locked Date Time|datetime| | | | |
|`CreditMemoNumber`|Credit Memo Number|string| |255| | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Description`|Description|string| |255| | |
|`DocumentNumber`|Document Number|string| |255| | |
|`EffectiveDate`|Effective Date|date| | | | |
|`ExternalReference`|External Reference|string| |255| | |
|`ExternalReferenceDataSource`|External Reference Data Source|string| |255| | |
|`FuncCrcyCnvTotAmtWithTax`|Functional Currency Converted Total Amount With Tax|double| | |18|6|
|`FunctionalCurrencyCvsnDate`|Functional Currency Conversion Date|date| | | | |
|`FunctionalCurrencyCvsnRate`|Functional Currency Conversion Rate|double| | |18|10|
|`FunctionalCurrencyIsoCode`|Functional Currency ISO Code|string| |40| | |
|`Id`|Credit Memo ID|id| |18| | |
|`IsCreditMemoLocked`|Is Credit Memo Locked|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LegalEntityAccountingPeriodId`|Legal Entity Accounting Period ID|reference| |18| | |
|`LegalEntityId`|Legal Entity ID|reference| |18| | |
|`NetCreditsApplied`|Net Credits Applied|currency| | |18|2|
|`NetRefundsApplied`|Net Refunds Applied|currency| | |18|2|
|`OwnerId`|Owner ID|reference| |18| | |
|`ReasonCode`|Reason Code|picklist| |40| | |
|`ReferenceEntityId`|ReferenceEntity ID|reference| |18| | |
|`SavedPaymentMethodId`|Saved Payment Method ID|reference| |18| | |
|`SettlementLevel`|Settlement Level|picklist| |255| | |
|`SourceAction`|Source Action|picklist| |255| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TaxLocaleType`|Tax Locale Type|picklist| |255| | |
|`TotalAdjustmentAmount`|Total Adjustment Amount|currency| | |18|2|
|`TotalAdjustmentAmountWithTax`|Total Adjustment Amount with Tax|currency| | |18|2|
|`TotalAdjustmentTaxAmount`|Total Adjustment Tax Amount|currency| | |18|2|
|`TotalAmount`|Total Amount|currency| | |18|2|
|`TotalAmountWithTax`|Total with Tax|currency| | |18|2|
|`TotalChargeAmount`|Total Charges|currency| | |18|2|
|`TotalChargeAmountWithTax`|Total Charge Amount with Tax|currency| | |18|2|
|`TotalChargeTaxAmount`|Total Charge Tax Amount|currency| | |18|2|
|`TotalCreditAmountApplied`|Total Credit Amount Applied|currency| | |18|2|
|`TotalCreditAmountUnapplied`|Total Credit Amount Unapplied|currency| | |18|2|
|`TotalTaxAmount`|Total Tax|currency| | |18|2|
|`TotalTaxesCapturedAtHeader`|Total Taxes Captured at Header|currency| | |18|2|

## CreditMemoFeed

Feed tracking for CreditMemo.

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

## CreditMemoHistory

History for tracked fields of CreditMemo.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CreditMemoId`|Credit Memo ID|reference| |18| | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Credit Memo History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## CreditMemoShare

Sharing for CreditMemo.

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

