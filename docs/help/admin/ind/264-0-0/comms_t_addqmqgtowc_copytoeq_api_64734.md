---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6de20fa9db17217259be6d7ba2f66d40dd9eefd2f867f7aff75c3d025d6fc91f
title: AddQMQGToWC_CopyToEQ API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_addqmqgtowc_copytoeq_api_64734.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_addqmqgtowc_copytoeq_api_64734.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca3c95003b0dd72542d1f40a31b1cd3764442d475cbedd032bea88f60d024fbb
description: Add members and a quote group to the working cart and copy it to the enterprise quote.
products:
  - Communications
release: "264"
---
# AddQMQGToWC\_CopyToEQ API

Add members and a quote group to the working cart and copy it to the enterprise quote.

This API is used with the AddQMQGToWCQLIsCopyToEQ Vlocity Integration Procedure (VIP) to add locations or subscribers and a quote group to the working cart and copy it to the enterprise quote.

## URI

```
/services/apexrest/vlocity_cmt/v1/integrationprocedure/AddQMQGToWC_CopyToEQ/
```

## HTTP Method

POST

## Request

```
{
  "MemberIds": [{
    "Id": "a5X3h000000xugJ"
  },
  {
    "Id": "a5X3h000000xugE"
  }],
  "QuoteGroupIds": [{
    "Id": "a453h000000I0i2"
  },
  {
    "Id": "a453h000000I0i7"
  }],
  "WorkingCartId": "0Q03h000000Yki5CAC",
  "SalesQuoteId": "0Q03h000000YkhlCAC"
}
```

## Response

```
{
  "SalesQuoteId": "0Q03h000000TpbH"
}
```