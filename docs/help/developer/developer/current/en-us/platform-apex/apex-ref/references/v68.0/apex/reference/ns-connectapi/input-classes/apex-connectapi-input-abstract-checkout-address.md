---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fdd7f351cebd2aa87f363948e45785ce212aa1b7c52e4b501573c6642587d303
title: ConnectApi.AbstractCheckoutAddressInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-abstract-checkout-address.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-abstract-checkout-address.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f644d53de25435abd119081bef48064bc7749f5320e0148a31c9dcfda110e17
products:
  - Salesforce Platform
---

# ConnectApi.AbstractCheckoutAddressInput

A checkout address.

This class is abstract.

Superclass of:

-   [`ConnectApi.CartShippingAddressInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-cart-shipping-address.md)

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`city`|String|City of the address.|Optional|53.0|
|`companyName`|String|Company name of the address.|Optional|59.0|
|`country`|String|ISO code of the address country. Must match one of the valid ISO codes defined within the org’s State-Country picklist.|Required|53.0|
|`firstName`|String|First name of the contact.|Optional|57.0|
|`id`|String|ID of the address.|Required|53.0|
|`lastName`|String|Last name of the contact.|Optional|57.0|
|`name`|String|Name of the contact.|Required|53.0|
|`postalCode`|String|ZIP code of the address.|Optional|53.0|
|`region`|String|ISO code of the address region. Must match one of the valid ISO codes defined within the org’s State-Country picklist.|Optional|53.0|
|`shipToPhoneNumber`|String|Phone number of the contact.|Optional|63.0|
|`street`|String|Street of the address.|Required|53.0|

