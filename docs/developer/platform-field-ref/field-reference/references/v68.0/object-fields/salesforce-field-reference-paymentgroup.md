---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bebd11e8a0d08a4f25be3dd87358e80333c7fab83c35ea99bee90383c77d4671
title: PaymentGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-paymentgroup.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-paymentgroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: afad2431f8837037c590bbebff3f3059abd641ed82c71f39a043c81bc57ddd3c
products:
  - Salesforce Platform
---

# PaymentGroup

Top-level object that groups all payment transactions that are processed for an order or invoice. PaymentGroup is a standalone object, so it isn’t required for users to execute payment transactions (authorizations, captures, refunds, and sales). This object is available in API version 48.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PaymentGroup](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_paymentgroup.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Payment Group ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`PaymentGroupNumber`|Payment Group Number|string| |255| | |
|`SourceObjectId`|Order ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

