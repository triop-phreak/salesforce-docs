---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f48998d0ff01b20b3dfe739e47b5bc41145a35a12c17359b1a765203db94e3e5
title: PaymentCredit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-paymentcredit.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-paymentcredit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f98b023b51eccfc2d804ba92006137036d913aa0e2223338483fcc8e4869ee05
products:
  - Salesforce Platform
---

# PaymentCredit

Tracks the amount of money returned to the customer. The return can be a store credit, a gift card, or another type of credit. It's linked to the original payment record and includes the total credit amount issued. This object is available in API version 65.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PaymentCredit](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_paymentcredit.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`Amount`|Amount|currency| | |18|2|
|`Balance`|Balance|currency| | |18|2|
|`Comments`|Comments|textarea| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CreditMemoId`|Credit Memo ID|reference| |18| | |
|`CreditType`|Credit Type|picklist| |40| | |
|`CreditTypeCategory`|Credit Type Category|picklist| |255| | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`EffectiveDate`|Effective Date|datetime| | | | |
|`Id`|Payment Credit ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`NetApplied`|Net Applied|currency| | |18|2|
|`OrderPaymentSummaryId`|Order Payment Summary ID|reference| |18| | |
|`PaymentCreditNumber`|Payment Credit Number|string| |255| | |
|`PaymentId`|Payment ID|reference| |18| | |
|`ReturnOrderId`|Return Order ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalApplied`|Total Applied|currency| | |18|2|
|`TotalCreditPendingTxnAmt`|Total Credit Pending Transaction Amount|currency| | |18|2|
|`TotalCreditTxnAmt`|Total Credit Transaction Amount|currency| | |18|2|
|`TotalUnapplied`|Total Unapplied|currency| | |18|2|

