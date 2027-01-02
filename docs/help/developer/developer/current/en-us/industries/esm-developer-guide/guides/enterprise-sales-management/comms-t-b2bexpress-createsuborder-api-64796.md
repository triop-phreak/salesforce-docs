---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: de2a2eaf264209f6b9fd7de7285035bac2c32a65eaadbdef3fca124f07ec1984
title: b2bExpress_CreateSubOrder API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/esm-developer-guide/guides/enterprise-sales-management/comms-t-b2bexpress-createsuborder-api-64796.md
canonical_url: https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-b2bexpress-createsuborder-api-64796.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 314351cb6ccf6e40911b6fc48eff72f7df540a59783bae5336fe87aa1d1fe119
products:
  - Industry Solutions
---

# b2bExpress_CreateSubOrder API

Create sub-orders for a given quote member. This API returns the record ID of the sub-order created.

## URI


```nolang
/services/apexrest/vlocity_cmt/v1/integrationprocedure/b2bExpress_CreateSubOrder/
```

## HTTP Method

POST

## Request


```nopage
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


```nopage
{
	"SubOrderId": "8014x000000PSFaAAO"
}

```

