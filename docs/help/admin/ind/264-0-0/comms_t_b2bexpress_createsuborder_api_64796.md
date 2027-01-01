---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 62141611c5244e225a06571e6a228748a1f494beceae9704486c6005702a9a80
title: b2bExpress_CreateSubOrder API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_b2bexpress_createsuborder_api_64796.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_b2bexpress_createsuborder_api_64796.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6fb9b13bcd64b97af42ec7c271e5d933eb2496bf41f0bace325bd003f7cd5ec2
description: Create sub-orders for a given quote member. This API returns the record ID of the sub-order created.
products:
  - Communications
release: "264"
---
# b2bExpress\_CreateSubOrder API

Create sub-orders for a given quote member. This API returns the record ID of the sub-order created.

## URI

```
/services/apexrest/vlocity_cmt/v1/integrationprocedure/b2bExpress_CreateSubOrder/
```

## HTTP Method

POST

## Request

```
{
	"AccountId": "0014x000006rsc1AAA",
	"MasterOrderId": "8014x000000PSFBAA4",
	"QuoteId": "0Q04x000000Y4d8CAC",
	"QuoteLineItems": {
		"Ids": [{
			"Id": "0QL4x000000YR3hGAG"
		}]
	},
	"SubOrderRecordTypeId": "0124x000000PXJUAA4"
}
```

## Response

```
{
	"SubOrderId": "8014x000000PSFaAAO"
}
```