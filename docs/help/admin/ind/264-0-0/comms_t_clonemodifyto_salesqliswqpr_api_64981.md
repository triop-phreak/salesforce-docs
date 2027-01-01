---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8428cbe9b879b52461bf1ceef81c85763086715b8b227094befd5d8d36eec530
title: CloneModifyTo_SalesQLIsWQPR API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_clonemodifyto_salesqliswqpr_api_64981.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_clonemodifyto_salesqliswqpr_api_64981.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b360393ea4f9ae865242cb39461db49e6d7ea229b20c1922b063d2625c922230
description: Clone the modified working cart quote line items (QLIs) to sales QLIs, delete the working cart, and update the Quote Product Rollup object.
products:
  - Communications
release: "264"
---
# CloneModifyTo\_SalesQLIsWQPR API

Clone the modified working cart quote line items (QLIs) to sales QLIs, delete the working cart, and update the Quote Product Rollup object.

This API is used with the CloneModifyWCToSalesQLIs Vlocity Integration Procedure (VIP) to copy the modified QLIs in the working cart to the sales QLIs, remove the working cart, and update the Quote Product Rollup object. Do not call this API in the bulk pricing flow.

## URI

```
/services/apexrest/vlocity_cmt/v1/integrationprocedure/CloneModifyTo_SalesQLIsWQPR/
```

## HTTP Method

POST

## Request

```
{
  "GroupCartId": "0Q03h000000Tu2BCAS",
  "SalesQuoteId": "0Q03h000000TpbH",
  "RootItemIds": [{
    "Id": "0QL3h000000gvHcGAI"
  },
  {
    "Id": "0QL3h000000gvHmGAI"
  }]
}
```

## Response

```
{
  "SalesQuoteId": "0Q03h000000TuXGCA0"
}
```