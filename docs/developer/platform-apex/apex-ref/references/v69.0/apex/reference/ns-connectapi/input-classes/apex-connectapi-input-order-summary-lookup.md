---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c33894840fb5d10abdd449a49c7f33fba8466cbdb076ecf676d9967db01dae32
title: ConnectApi.OrderSummaryLookupInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-order-summary-lookup.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-order-summary-lookup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c960be168dc407c3f493e10eb08236c68785613b7e40afcf500040e92cc2f0de
products:
  - Salesforce Platform
---

# ConnectApi.OrderSummaryLookupInput

Order summary lookup input.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`orderSummaryIdOrRefNumber`|String|Either the order summary ID or reference number value.|Required|58.0|
|`verification`|[`ConnectApi.OrderSummaryVerificationInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-order-summary-verification.md)|Verification attributes for guest shoppers.|Optional|58.0|

