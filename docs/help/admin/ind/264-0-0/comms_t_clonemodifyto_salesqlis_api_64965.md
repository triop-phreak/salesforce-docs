---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7be419508af51b8728353dd3fb32b139365c22ebc183b481452f11a20354d541
title: CloneModifyTo_SalesQLIs API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_clonemodifyto_salesqlis_api_64965.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_clonemodifyto_salesqlis_api_64965.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 351a7886a914b4b9075c1a90cffc0b9082c4e123dfcf4b821642299b907ad57c
description: Clone modified working cart quote line items (QLIs) to sales QLIs and delete the working cart.
products:
  - Communications
release: "264"
---
# CloneModifyTo\_SalesQLIs API

Clone modified working cart quote line items (QLIs) to sales QLIs and delete the working cart.

This API is used with the CloneModifyWorkingCartToSalesQLIs Vlocity Integration Procedure (VIP) to copy the modified QLIs in the working cart to the sales QLIs.

## URI

```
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