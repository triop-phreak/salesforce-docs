---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ef8b679967b34d9245edda60aec19da5bf00627a0d354954fa33172191557439
title: CloneEQLIsToWC_PriceCopyBackToEQ API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_cloneeqlistowc_pricecopybacktoeq_api_64949.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_cloneeqlistowc_pricecopybacktoeq_api_64949.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 546e2b35a36b79d2b8f846080f38980bbdc63af0601cbde7ba2cf0ae4a491600
description: Clone enterprise quote line items (QLIs) to working cart, apply pricing, and copy back to the enterprise quote.
products:
  - Communications
release: "264"
---
# CloneEQLIsToWC\_PriceCopyBackToEQ API

Clone enterprise quote line items (QLIs) to working cart, apply pricing, and copy back to the enterprise quote.

This API is used with the CloneEQLIsToWCPriceCopyEQLIs Vlocity Integration Procedure (VIP) to run pricing for enterprise quote line items.

## URI

```
/services/apexrest/vlocity_cmt/v1/integrationprocedure/CloneEQLIsToWC_PriceCopyBackToEQ/
```

## HTTP Method

POST

## Request

```
{
  "SalesQuoteId": "0Q03h000000TuXG",
  "RootItemIds": [{
    "Id": "0QL3h000000Pvy4GAC"
  }]
}
```

## Response

```
{
  "SalesQuoteId": "0Q03h000000TpbH"
}
```