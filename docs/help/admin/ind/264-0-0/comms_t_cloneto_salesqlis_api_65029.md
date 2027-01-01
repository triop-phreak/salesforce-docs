---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a8dbaf280255bb852617a74815d034accddd528023693e3a1d0e97b9313b605f
title: CloneTo_SalesQLIs API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_cloneto_salesqlis_api_65029.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_cloneto_salesqlis_api_65029.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cc4ae1e17efa49683ccfeab673f331d7134fac7bba65cbb77f789b2fafe07cda
description: Clone the working cart quote line items (QLIs) to sales QLIs.
products:
  - Communications
release: "264"
---
# CloneTo\_SalesQLIs API

Clone the working cart quote line items (QLIs) to sales QLIs.

This API is used with the CloneWorkingCartToSalesQLIs Vlocity Integration Procedure (VIP) to copy the working cart QLIs to the sales QLIs.

## URI

```
/services/apexrest/vlocity_cmt/v1/integrationprocedure/CloneTo_SalesQLIs/
```

## HTTP Method

POST

## Request

```
{
  "GroupCartId": "0Q03h000000Tu55CAC",
  "SalesQuoteId": "0Q03h000000Tu4q"
}
```

## Response

```
{
  "SalesQuoteId": "0Q03h000000TpbH"
}
```