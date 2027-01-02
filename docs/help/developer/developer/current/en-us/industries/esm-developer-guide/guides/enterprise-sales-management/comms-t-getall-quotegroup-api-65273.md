---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e55c348b0caa2b9522dbe0e2d31fe1a623212877597590b3404f6dfe1ae4676c
title: getAll_QuoteGroup API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/esm-developer-guide/guides/enterprise-sales-management/comms-t-getall-quotegroup-api-65273.md
canonical_url: https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-getall-quotegroup-api-65273.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ddabe81b892f3c00f75367999bd1bd94420096255f84da98a01ad730b67afb41
products:
  - Industry Solutions
---

# getAll_QuoteGroup API

Get all custom quote groups for a sales quote.

This API is used with the GetAllQGroupForSQ Vlocity Integration Procedure (VIP) to custom groups for a sales quote based on the SalesQuoteId parameter value.

## URI


```nolang
/services/apexrest/vlocity_cmt/v1/integrationprocedure/getAll_QuoteGroup/
```

## HTTP Method

POST

## Request

```
 {
 	"SalesQuoteId": "0Q03h000000TuXGCA0"
 }

```

## Response

```
{
  "QuoteGroups": [{
    "QuoteGroupId": "a455w000001vak5AAA",
    "GroupName": "ES"
  },
  {
    "QuoteGroupId": "a455w000001vakAAAQ",
    "GroupName": "PS"
  }]
}
```

