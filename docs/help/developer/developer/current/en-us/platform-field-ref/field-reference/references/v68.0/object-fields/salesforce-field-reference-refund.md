---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: de0154c0633681cf480eb513b54d77661dff1b317f91ada338d3690784bc35cf
title: Refund
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-refund.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-refund.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ecc52503542c27a3266d5d0b4327c36683fd4476b1b9a2062485bcb1fdf772d
products:
  - Salesforce Platform
---

# Refund

Represents a refund made against a payment. This object is available in API version 48.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [Refund](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_refund.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`Amount`|Amount|currency| | |18|2|
|`Balance`|Balance|currency| | |18|2|
|`CancellationDate`|Cancellation Date|datetime| | | | |
|`CancellationEffectiveDate`|Cancellation Effective Date|datetime| | | | |
|`CancellationGatewayDate`|Cancellation Gateway Date|datetime| | | | |
|`CancellationGatewayRefNumber`|Cancellation Gateway Reference Number|string| |255| | |
|`CancellationGatewayResultCode`|Cancellation Gateway Result Code|string| |64| | |
|`CancellationSfResultCode`|Cancellation Salesforce Result Code|string| |64| | |
|`ClientContext`|Client Context|textarea| |2000| | |
|`Comments`|Comments|textarea| |1000| | |
|`CorporateCurrencyCnvAmount`|Corporate Currency Converted Amount|double| | |18|6|
|`CorporateCurrencyCvsnDate`|Corporate Currency Conversion Date|date| | | | |
|`CorporateCurrencyCvsnRate`|Corporate Currency Conversion Rate|double| | |18|10|
|`CorporateCurrencyIsoCode`|Corporate Currency ISO Code|string| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Date`|Date|datetime| | | | |
|`EffectiveDate`|Effective Date|datetime| | | | |
|`Email`|Audit Email|email| |80| | |
|`FunctionalCurrencyCnvAmount`|Functional Currency Converted Amount|double| | |18|6|
|`FunctionalCurrencyCvsnDate`|Functional Currency Conversion Date|date| | | | |
|`FunctionalCurrencyCvsnRate`|Functional Currency Conversion Rate|double| | |18|10|
|`FunctionalCurrencyIsoCode`|Functional Currency ISO Code|string| |40| | |
|`GatewayDate`|Gateway Date|datetime| | | | |
|`GatewayRefNumber`|Gateway Reference Number|string| |255| | |
|`GatewayResultCode`|Gateway Result Code|string| |64| | |
|`GatewayResultCodeDescription`|Gateway Result Code Description|string| |255| | |
|`Id`|Refund ID|id| |18| | |
|`ImpactAmount`|Impact Amount|currency| | |18|2|
|`IpAddress`|IP Address|string| |39| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LegalEntityAccountingPeriodId`|Legal Entity Accounting Period ID|reference| |18| | |
|`LegalEntityId`|Legal Entity ID|reference| |18| | |
|`MacAddress`|MAC Address|string| |32| | |
|`NetApplied`|Net Applied|currency| | |18|2|
|`OrderPaymentSummaryId`|Order Payment Summary ID|reference| |18| | |
|`PaymentGatewayId`|Payment Gateway ID|reference| |18| | |
|`PaymentGroupId`|Payment Group ID|reference| |18| | |
|`PaymentId`|Payment ID|reference| |18| | |
|`PaymentIntentId`|Payment Intent ID|reference| |18| | |
|`PaymentMethodId`|Payment Method ID|reference| |18| | |
|`Phone`|Phone|phone| |40| | |
|`ProcessingMode`|Processing Mode|picklist| |255| | |
|`ReasonCode`|Reason Code|picklist| |40| | |
|`ReferenceRecordId`|Reference Record ID|reference| |18| | |
|`RefundNumber`|Refund Number|string| |255| | |
|`SfResultCode`|Salesforce Result Code|picklist| |255| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalApplied`|Total Applied|currency| | |18|2|
|`TotalUnapplied`|Total Unapplied|currency| | |18|2|
|`Type`|Type|picklist| |255| | |

