---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f6abd0e6f8373f5bcf7a69f675488563aa1be956c7359a53fdbd695d2d0482d
title: b2bExpress_updateQuantityAndReprice API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_b2bexpress_updatequantityandreprice_api_64934.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_b2bexpress_updatequantityandreprice_api_64934.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f706431e91dfac5be07b2a8cef90470ccfd25f6bfd2d63cb7253b3dacf81731
description: Update quantity and perform repricing for a given quote ID and quantity.
products:
  - Communications
release: "264"
---
# b2bExpress\_updateQuantityAndReprice API

Update quantity and perform repricing for a given quote ID and quantity.

## URI

```
/services/apexrest/vlocity_cmt/v1/integrationprocedure/b2bExpress_updateQuantityAndReprice/
```

## HTTP Method

POST

## Request

```
{
	"Quantity": 5,
	"QuoteId": "0Q04W000001nw9lSAA"
}
```

## Response

```
{}
```