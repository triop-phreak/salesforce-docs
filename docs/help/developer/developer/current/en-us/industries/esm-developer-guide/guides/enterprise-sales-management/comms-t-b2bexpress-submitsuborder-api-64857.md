---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1fa7aa1776ba80b050a097ecce4b5e072bf3c82b1a79f3a6262f64247983c9e5
title: b2bExpress_SubmitSubOrder API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/esm-developer-guide/guides/enterprise-sales-management/comms-t-b2bexpress-submitsuborder-api-64857.md
canonical_url: https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-b2bexpress-submitsuborder-api-64857.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b199a5a136eaa154a0095265d2f46fb6730fbfd122ee8d49f546ad64b82114e
products:
  - Industry Solutions
---

# b2bExpress_SubmitSubOrder API

Submit an order.

You can enable either CPQ or OM by making the appropriate element in the Integration Procedure active: CreateAssetsFlow-CPQ or CreateAssetsFlow-OM.

## URI


```nolang
/services/apexrest/vlocity_cmt/v1/integrationprocedure/b2bExpress_SubmitSubOrder/
```

## HTTP Method

POST

## Request


```nopage
{
	"ContextId": "8015e0000004DofAAE"
}	

```

## Response


```nopage
{
	"canSubmitOrder": true,
	"canSubmitOrderMessage": "",
	"cpqCreateAssetsValue": "OM",
	"errorMessage": "{\"isOff\":false,\"isOk\":true,\"planId\":\"a2y5e000000bqdV\"}",
	"errorStatus": "OK",
	"hasError": false,
	"message": ""
}
```

