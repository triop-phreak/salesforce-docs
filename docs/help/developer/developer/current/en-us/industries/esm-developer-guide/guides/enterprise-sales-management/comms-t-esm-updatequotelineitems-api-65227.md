---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 48ac57b81d00b6fcac6ce66530053e7c41e0fb67a365a838ea0041c76ee98d02
title: ESM_UpdateQuoteLineItems API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/esm-developer-guide/guides/enterprise-sales-management/comms-t-esm-updatequotelineitems-api-65227.md
canonical_url: https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-esm-updatequotelineitems-api-65227.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a409bbaa282880a31aada7a350d2415016c39193f4f4c0ba7cab8f05fc39ddec
products:
  - Industry Solutions
---

# ESM_UpdateQuoteLineItems API

Update a quote line item and its related child items with the given set of fields and values.

## URI


```nolang
/services/apexrest/vlocity_cmt/v1/integrationprocedure/ESM_UpdateQuoteLineItems/
```

## HTTP Method

POST

## Request

```
{
	"cartItemIds": "0QLB0000000cH3LOAU",
	"fieldValues": {
		"devopsimpkg19__ServiceIdentifier__c": "9876543210"
	},
	"objectType": "QuoteLineItem"
}

```

## Response

```
{
	"TotalRecordsProcessed": 6,
	"errorCode": "INVOKE-200",
	"error": "OK"
}
```

