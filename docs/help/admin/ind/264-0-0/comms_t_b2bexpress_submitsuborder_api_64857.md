---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3217efc0841ec17497366242ce3bac4f73193c20161ac4acd2f7ec15d6c7538
title: b2bExpress_SubmitSubOrder API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_b2bexpress_submitsuborder_api_64857.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_b2bexpress_submitsuborder_api_64857.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 12001b87326cfffa19b82ae80cdec884e6d93265f1c99cce4ba0bdaa31928e16
description: Submit an order.
products:
  - Communications
release: "264"
---
# b2bExpress\_SubmitSubOrder API

Submit an order.

You can enable either CPQ or OM by making the appropriate element in the Integration Procedure active: CreateAssetsFlow-CPQ or CreateAssetsFlow-OM.

## URI

```
/services/apexrest/vlocity_cmt/v1/integrationprocedure/b2bExpress_SubmitSubOrder/
```

## HTTP Method

POST

## Request

```
{
	"ContextId": "8015e0000004DofAAE"
}	
```

## Response

```
{
	"canSubmitOrder": true,
	"canSubmitOrderMessage": "",
	"cpqCreateAssetsValue": "OM",
	"errorMessage": "{"isOff":false,"isOk":true,"planId":"a2y5e000000bqdV"}",
	"errorStatus": "OK",
	"hasError": false,
	"message": ""
}
```