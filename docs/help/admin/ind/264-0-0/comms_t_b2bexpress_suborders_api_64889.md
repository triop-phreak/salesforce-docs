---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ef62610f454d21121766e5e749be0797a1d6359daf8e310dc7c7632fe9bed0f3
title: b2bExpress_SubOrders API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_b2bexpress_suborders_api_64889.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_b2bexpress_suborders_api_64889.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36a989aaf3321fefff8210750368c379e845d8acf5ceb4f4de4de030306dc9a1
description: Create sub-orders for a given quote member.
products:
  - Communications
release: "264"
---
# b2bExpress\_SubOrders API

Create sub-orders for a given quote member.

## URI

```
/services/apexrest/vlocity_cmt/v1/integrationprocedure/b2bExpress_SubOrders/
```

## HTTP Method

POST

## Request

```
{
	"AccountId": "0014x000002P0arAAC",
	"MasterOrderId": "8014x000000QEldAAG",
	"QuoteId": "0Q04x000000YcYbCAK",
	"QuoteMember": {
		"City": "Gaithersburg",
		"Country": "United States",
		"Id": "a4t4x000000cxPgAAI",
		"Name": "7769 Nec Street",
		"QuoteLineItems": [{
			"Id": "0QL4x000000Z0OmGAK"
		}, {
			"Id": "0QL4x000000Z0OnGAK"
		}, {
			"Id": "0QL4x000000Z0OoGAK"
		}, {
			"Id": "0QL4x000000Z0OpGAK"
		}, {
			"Id": "0QL4x000000Z0OqGAK"
		}, {
			"Id": "0QL4x000000Z0OrGAK"
		}, {
			"Id": "0QL4x000000Z0OsGAK"
		}, {
			"Id": "0QL4x000000Z0OtGAK"
		}, {
			"Id": "0QL4x000000Z0OuGAK"
		}],
		"State": "MD"
	},
	"SARecordTypeId": "0124x000000PXJLAA4",
	"SORecordTypeId": "0124x000000PXJUAA4"
}
```

## Response

```
{
	"SubOrderCreated": {
		"RecordId": "8014x000000QEldAAG"
	}
}
```