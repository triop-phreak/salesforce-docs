---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cbc4123005e850407bfc91e4ab48a70df18d439c4d8063ccd27b398f6413b432
title: Sustainability Purchase Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/requests/connect-requests-sustainability-purchase-input.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/connect-requests-sustainability-purchase-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df30db45ed1fa6ec4aaf8eab94c54ec1ace0ab2376abc815d6238dffe15df0c6
products:
  - Net Zero
---

# Sustainability Purchase Input

Input representation of the sustainability carbon credit purchase.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`billingAddress`|[Billing Address Input](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/connect-requests-billing-address-input.md)|The billing address associated with the sustainability purchase.|Optional|57.0|
|`description`|String|The description of the sustainability purchase.|Optional|57.0|
|`externalIdentifier`|String|The external identifier of the data that is imported for the carbon credit project.|Required|57.0|
|`invoiceNumber`|String|The invoice number associated with the sustainability purchase.|Optional|57.0|
|`name`|String|The name of the environmental project that generates carbon credits by removing greenhouse gases or preventing a certain quantity of greenhouse gases from being released.|Required|57.0|
|`purchaseOrderNumber`|String|The purchase order number associated with the sustainability purchase.|Optional|57.0|
|`type`|String|The type of the sustainability purchase.|Required|57.0|

