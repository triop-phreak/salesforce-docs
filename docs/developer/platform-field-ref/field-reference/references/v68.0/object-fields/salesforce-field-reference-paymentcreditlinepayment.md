---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 495f18d79fb34062e1846395aa0e8552e15e9d1e1c2575f4f40edffdf6d72dc5
title: PaymentCreditLinePayment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-paymentcreditlinepayment.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-paymentcreditlinepayment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d3f47adfc60ebc5af0f11573064d3c2d657240c99a92b1493842fb7eb9a381a4
products:
  - Salesforce Platform
---

# PaymentCreditLinePayment

A payment credit line payment. This object is available in API version 65.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PaymentCreditLinePayment](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_paymentcreditlinepayment.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Amount`|Amount|currency| | |18|2|
|`AppliedDate`|Applied Date|datetime| | | | |
|`AssociatedAccountId`|Account ID|reference| |18| | |
|`AssociatedLineId`|Payment Credit Line Payment ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Description`|Description|string| |255| | |
|`HasBeenUnapplied`|Has Been Unapplied|boolean| | | | |
|`Id`|Payment Credit Line Payment ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`PaymentCreditId`|Payment Credit ID|reference| |18| | |
|`PaymentCreditLinePaymentNumber`|Payment Credit Line Payment Number|string| |255| | |
|`PaymentId`|Payment ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|picklist| |255| | |
|`UnappliedDate`|Unapplied Date|datetime| | | | |

