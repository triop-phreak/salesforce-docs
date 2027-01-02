---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3331061af5bee82a582406ba862531edfed9ba2474e947ae33df33d689ac7135
title: AddMem_ToQG API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/esm-developer-guide/guides/enterprise-sales-management/comms-t-addmem-toqg-api-64718.md
canonical_url: https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-addmem-toqg-api-64718.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c2013c1b58ebac763a7d16c82f74eb0ff8e70bd892a1eab97b7a0e7a985b44c
products:
  - Industry Solutions
---

# AddMem_ToQG API

Add members to a quote group.

This API is used with the AddMembersToQGroup Vlocity Integration Procedure (VIP) to add locations or subscribers to the specified quote group.

## URI


```nolang
/services/apexrest/vlocity_cmt/v1/integrationprocedure/AddMem_ToQG/
```

## HTTP Method

POST

## Request


```nopage
{
  "SalesQuoteId": "0Q05w000001ls3PCAQ",
  "QuoteGroupId": "a453h000000QRgF",
  "Members": [{
    "Id": "a5X5w000002CQ4c"
  },
  {
    "Id": "a5X5w000002DFEd"
  },
  {
    "Id": "a5X5w000002DFEi"
  },
  {
    "Id": "a5X5w000002CQ4b"
  }]
}
```

## Response


```nopage
{
  "QuoteGroupId": "0Q03h000000TpbH"
}
```

