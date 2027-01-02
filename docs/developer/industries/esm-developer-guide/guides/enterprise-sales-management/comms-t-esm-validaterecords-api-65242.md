---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6762cb1c68a908acd1cde3d4829ce435aaf0dbec73e8bd7d72b7b6848b06a395
title: ESM_validateRecords API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/esm-developer-guide/guides/enterprise-sales-management/comms-t-esm-validaterecords-api-65242.md
canonical_url: https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-esm-validaterecords-api-65242.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: af11f647e27be2002659b700c489fe4ca2afa65f8b5e8f0b06b083a57103cbcb
products:
  - Industry Solutions
---

# ESM_validateRecords API

Validate quote line items.

This API is used to check if any of the specified line items has a product for which the Location Depend option is selected. If this option is selected for a product in any of the selected line items, this API checks if a connection date is provided for those line items.

## URI


```nolang
/services/apexrest/vlocity_cmt/v1/integrationprocedure/ESM_validateRecords/

```

## HTTP Method

POST

## Request

```
{
	"recordIds": [
		"0QLB0000000cH3LOAU",
		"0QLB0000000cH3ROAU",
		"0QLB0000000cH3XOAU",
		"0QLB0000000cH3jOAE",
		"0QLB0000000cH3pOAE",
		"0QLB0000000cH3vOAE",
		"0QLB0000000cH41OAE",
		"0QLB0000000cH4POAU",
		"0QLB0000000cH4VOAU",
		"0QLB0000000cH4bOAE",
		"0QLB0000000cH4hOAE"
	],
	"objectType": "QuoteLineItem"
}

```

## Response

```
{
	"response": {},
	"ResponseActionStatus": true,
	"ValidateRecordsByBatch": {
		"errorCode": "INVOKE-200",
		"error": "OK"
	},
	"ValidateRecordsByBatchStatus": true,
	"ValidateRecordsStatus": false,
	"options": {
		"useQueueableApexRemoting": false,
		"queueableChainable": false,
		"ignoreCache": true,
		"resetCache": false,
		"chainable": false
	},
	"objectType": "QuoteLineItem",
	"recordIds": [
		"0QLB0000000cH3LOAU",
		"0QLB0000000cH3ROAU",
		"0QLB0000000cH3XOAU",
		"0QLB0000000cH3jOAE",
		"0QLB0000000cH3pOAE",
		"0QLB0000000cH3vOAE",
		"0QLB0000000cH41OAE",
		"0QLB0000000cH4POAU",
		"0QLB0000000cH4VOAU",
		"0QLB0000000cH4bOAE",
		"0QLB0000000cH4hOAE"
	]
}
```

