---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 075b64a0076e71f0d377b81eaa03fbf803aa7f3c1d3bf5a028d46c0fa1e139c8
title: CloneModifyTo_SalesQLIsWQPR API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/esm-developer-guide/guides/enterprise-sales-management/comms-t-clonemodifyto-salesqliswqpr-api-64981.md
canonical_url: https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-clonemodifyto-salesqliswqpr-api-64981.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e980487a6d7b374ea42656a541c15444beb6f674f52038464c3e9b1e7d3c74d
products:
  - Industry Solutions
---

# CloneModifyTo_SalesQLIsWQPR API

Clone the modified working cart quote line items (QLIs) to sales QLIs, delete the working cart, and update the Quote Product Rollup object.

This API is used with the CloneModifyWCToSalesQLIs Vlocity Integration Procedure (VIP) to copy the modified QLIs in the working cart to the sales QLIs, remove the working cart, and update the Quote Product Rollup object. Do not call this API in the bulk pricing flow.

## URI


```nolang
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

