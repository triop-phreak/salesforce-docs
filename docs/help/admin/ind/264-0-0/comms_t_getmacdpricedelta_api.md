---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 017b172479a02b500b297106116c5334f5c16ea35d1a2041c2c89c8991f951d3
title: getMACDPriceDelta API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_getmacdpricedelta_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_getmacdpricedelta_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 024b27731f2c0db8ba41e33c17abacb0ba7e00c5a5de1efc765155380941626d
description: Get the difference in the recurring price before and after the MACD operation.
products:
  - Communications
release: "264"
---
# getMACDPriceDelta API

Get the difference in the recurring price before and after the MACD operation.

## HTTP Method

POST

## Request

```
{
    "quoteId": "0Q0Hs000003pgYFKAY"
  }
```

## Response

```
{
    "percentageMACDDelta": 0.00,
    "absoluteMACDDelta": 0.00,
    "errorCode": "INVOKE-200",
    "error": "OK"
  }
```