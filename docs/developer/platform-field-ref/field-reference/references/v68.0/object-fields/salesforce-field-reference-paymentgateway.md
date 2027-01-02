---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f071e9f46dff3c706091f7d07ef3ee57b387175efa1c7913dfa20b9e9d6ace45
title: PaymentGateway
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-paymentgateway.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-paymentgateway.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e34d79d2f8e20bfb9f37a734517d3d92e147c3132d47dbbf4601f8e62de3ed4e
products:
  - Salesforce Platform
---

# PaymentGateway

Platform object that represents the connection to an external payment gateway. This object is available in API version 48.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PaymentGateway](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_paymentgateway.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Comments`|Comments|textarea| |1000| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DefaultTapToPayLocation`|Tap To Pay Location|string| |40| | |
|`ExternalReference`|External Reference|string| |255| | |
|`GatewayMode`|Gateway Mode|picklist| |255| | |
|`Id`|Payment Gateway ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MerchantAccountId`|Merchant Account ID|reference| |18| | |
|`MerchantCredentialId`|Named Credential ID|reference| |18| | |
|`PaymentGatewayName`|Payment Gateway Name|string| |255| | |
|`PaymentGatewayProviderId`|Payment Gateway Provider ID|reference| |18| | |
|`PaymentProcessor`|Payment Processor|picklist| |255| | |
|`PaymentStatus`|Payment Status|picklist| |255| | |
|`PayoutStatus`|Payout Status|picklist| |255| | |
|`ProviderAccount`|Provider Account ID|string| |50| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

