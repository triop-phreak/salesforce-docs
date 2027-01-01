---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b98dac20e28fcf89ec010c2495c74d0cf41bc7d86cfb529deaf8f52b9a939bc
title: getDiscountedQLICount API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_getdiscountedqlicount_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_getdiscountedqlicount_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 79e49770f62386d2da5993add5498ddbc628f94a09188ff24b666b9c99fd15cd
description: Get the count of quote line items for a specific QuoteAppliedPromotionItem.
products:
  - Communications
release: "264"
---
# getDiscountedQLICount API

Get the count of quote line items for a specific QuoteAppliedPromotionItem.

## HTTP Method

POST

## Request

```
{
   "QuoteAppliedPromotionIds":["a3ZHu000002mhsqMAA"]
 }
```

## Response

```
{"aggrResults":{"a3ZHu000002mhsqMAA":1}
```