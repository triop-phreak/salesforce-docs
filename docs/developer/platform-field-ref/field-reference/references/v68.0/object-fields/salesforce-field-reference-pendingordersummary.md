---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b09f54b2a1f64512a865f86179977df00d2866acd41efa61b62f93aeec943304
title: PendingOrderSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-pendingordersummary.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-pendingordersummary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 85df086535cb407b7216c31f20a3a4148a86e95818016d0341ce658453f6d2b0
products:
  - Salesforce Platform
---

# PendingOrderSummary

Object representing a B2C Commerce order ingested via High Scale Orders before an OrderSummary is created for it. Optimized for online transaction processing (OLTP). This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PendingOrderSummary](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_pendingordersummary.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`BillToContactId`|Contact ID|reference| |18| | |
|`BillingEmailAddress`|Billing Email Address|email| |80| | |
|`BillingPhoneNumber`|Billing Phone Number|phone| |40| | |
|`CreatedById`|User ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Description`|Description|string| |255| | |
|`ExternalId`|External Id|string| |255| | |
|`ExternalReferenceIdentifier`|External Reference Identifier|string| |255| | |
|`GrandTotalAmount`|Grand Total Amount|currency| | |18|2|
|`Id`|Pending Order Summary ID|id| |18| | |
|`LastModifiedById`|User ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`OrderNumber`|Order Number|string| |255| | |
|`OrderedDate`|Ordered Date|datetime| | | | |
|`Payload`|Payload|textarea| |131072| | |
|`PayloadType`|Payload Type|picklist| |255| | |
|`ProcessingInstructions`|Processing Instructions|textarea| |255| | |
|`SalesChannelId`|Sales Channel ID|reference| |18| | |
|`SalesStoreId`|Store ID|reference| |18| | |
|`ShopperName`|Shopper Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

