---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb2607d672f9f77f36421e6325669b7e5817c09e5964d8ba7fd08b276e11d54e
title: PaymentLink
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-paymentlink.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-paymentlink.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 40fac9fc94e84211ae63ddb33b0ed47365eaf6e8bc66c67458eb8533d857bf4c
products:
  - Salesforce Platform
---

# PaymentLink

A link that a merchant can share with customers to collect payments for products and services. The payment link, which you can embed into a Salesforce app or send directly to a customer, directs the customer to a Pay Now payment page. The page can show a total amount owed or an itemized list or products, shipping and tax charges, and a total amount owed. The customer enters their contact and payment details, and submits their payment. The amounts are shown in the store's currency. This object is available in API version 58.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PaymentLink](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_paymentlink.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`Amount`|Amount|currency| | |18|0|
|`CartId`|Cart ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`CustomMetadata`|Custom Metadata|textarea| |1000| | |
|`Description`|Description|textarea| |131072| | |
|`ExpiryTime`|Expiration|datetime| | | | |
|`Id`|Payment Link ID|id| |18| | |
|`IsBusinessAccountPayment`|Is Business Account Payment|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PaymentInitiationSource`|Payment Initiation Source|string| |1000| | |
|`PaymentLinkNumber`|Payment Link Number|string| |255| | |
|`PaymentMethodSetId`|Merchant Account Payment Method Set ID|reference| |18| | |
|`PaymentUrl`|Payment URL|url| |255| | |
|`QrCodeImageId`|Content Version ID|reference| |18| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TaxAmount`|Tax Amount|currency| | |18|0|
|`Title`|Title|string| |80| | |
|`Type`|Type|picklist| |255| | |
|`UsageType`|Usage Type|picklist| |255| | |

## PaymentLinkShare

Sharing for PaymentLink.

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

