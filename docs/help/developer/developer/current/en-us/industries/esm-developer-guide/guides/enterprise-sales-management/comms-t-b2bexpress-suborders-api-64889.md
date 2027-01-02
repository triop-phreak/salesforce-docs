---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 860a7a17209d852e1ae58374a0a61be66ce9b75d95dbc2e9546db0f09b9abf8f
title: b2bExpress_SubOrders API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/esm-developer-guide/guides/enterprise-sales-management/comms-t-b2bexpress-suborders-api-64889.md
canonical_url: https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-b2bexpress-suborders-api-64889.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b056763cb3d7f61bbb6d761a254f46d79ee4ff34b3363e11ea73c5366ac665e
products:
  - Industry Solutions
---

# b2bExpress_SubOrders API

Create sub-orders for a given quote member.

## URI


```nolang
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

