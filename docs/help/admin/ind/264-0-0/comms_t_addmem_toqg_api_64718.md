---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 39a247e4b870298cf64e68572f645a59cb8b34f4b0b5a41dce81a75d43135375
title: AddMem_ToQG API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_addmem_toqg_api_64718.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_addmem_toqg_api_64718.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 45d6b845b699edb8bb7cd85622c52e1b6ce408648940faec02ba0143ea230d01
description: Add members to a quote group.
products:
  - Communications
release: "264"
---
# AddMem\_ToQG API

Add members to a quote group.

This API is used with the AddMembersToQGroup Vlocity Integration Procedure (VIP) to add locations or subscribers to the specified quote group.

## URI

```
/services/apexrest/vlocity_cmt/v1/integrationprocedure/AddMem_ToQG/
```

## HTTP Method

POST

## Request

```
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

```
{
  "QuoteGroupId": "0Q03h000000TpbH"
}
```