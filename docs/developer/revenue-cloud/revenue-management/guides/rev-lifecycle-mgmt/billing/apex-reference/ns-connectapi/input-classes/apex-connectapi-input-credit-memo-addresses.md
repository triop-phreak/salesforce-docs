---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: afacd05efa8068a0915411b8d14dcc8ecb7b77c9a4f525d0bbeea611f2d1fbee
title: ConnectApi.CreditMemoAddressesInputRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-credit-memo-addresses.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-input-credit-memo-addresses.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 79a716abbba15c2bb07be53d0bedf31cee02b233f189d66263ed7df79d40e2b7
products:
  - Revenue Cloud
---

# ConnectApi.CreditMemoAddressesInputRequest

Input representation of the details of the billing and shipping addresses.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`billingAddress`|[ConnectApi.BillingAddressRequest](https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-input-address.md)|Billing address for charge or adjustment line.|Optional|62.0|
|`shippingAddress`|[ConnectApi.BillingAddressRequest](https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-input-address.md)|Shipping address for charge or adjustment line.|Optional|62.0|

