---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 91e3f252276cd32e3e125ad3ba273cd7b8a3eabb51621e3b2173146286ebbe35
title: CloneModifyTo_SalesQLIs API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/esm-developer-guide/guides/enterprise-sales-management/comms-t-clonemodifyto-salesqlis-api-64965.md
canonical_url: https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-clonemodifyto-salesqlis-api-64965.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c11bebcc865ba78194cd13a387cbdc7a8a94a86e94cc09490a4c25ebe82203c8
products:
  - Industry Solutions
---

# CloneModifyTo_SalesQLIs API

Clone modified working cart quote line items (QLIs) to sales QLIs and delete the working cart.

This API is used with the CloneModifyWorkingCartToSalesQLIs Vlocity Integration Procedure (VIP) to copy the modified QLIs in the working cart to the sales QLIs.

## URI


```nolang
/services/apexrest/vlocity_cmt/v1/integrationprocedure/CloneModifyTo_SalesQLIs/
```

## HTTP Method

POST

## Request

```
{
  "SalesQuoteId": "0Q03h000000Tu4q",
  "RootItemIds": [{
    "Id": "0QL3h000000gv5UGAQ"
  },
  {
    "Id": "0QL3h000000gv5eGAA"
  }]
}
```

## Response

```
{
  "SalesQuoteId": "0Q03h000000Tu4q"
}
```

