---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 874affa21299e57a2331b50fe3d37bbc636ea8ca202aec6046e2bd5cb81586b4
title: PaymentCreditTransaction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-paymentcredittransaction.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-paymentcredittransaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a33bba57db51b0eaf8f7c83be109c09d5e08564f897cb853e32372af6e47ddd0
products:
  - Salesforce Platform
---

# PaymentCreditTransaction

A payment credit transaction. This object is available in API version 65.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PaymentCreditTransaction](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_paymentcredittransaction.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Amount`|Amount|currency| | |18|2|
|`AssociatedAccountId`|Account ID|reference| |18| | |
|`ClientContext`|Client Context|textarea| |2000| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`ExternalReference`|External Reference|string| |255| | |
|`Id`|Payment Credit Transaction ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`PaymentCreditId`|Payment Credit ID|reference| |18| | |
|`PaymentCreditTransactionNumber`|Payment Credit Transaction Number|string| |255| | |
|`ProcessingMode`|Processing Mode|picklist| |255| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TransactionMessage`|Transaction Message|string| |255| | |

