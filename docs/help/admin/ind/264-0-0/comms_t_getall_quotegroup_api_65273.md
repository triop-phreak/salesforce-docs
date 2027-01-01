---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b272b3cc576d0c6a1824b8b5cdfe1b4ba5dc198dc51faf57136a5dc29a27d8b5
title: getAll_QuoteGroup API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_getall_quotegroup_api_65273.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_getall_quotegroup_api_65273.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3f57ddc0e66f104eb6e8998ffc517218d14fcae718cae9992ccaceca10f810b
description: Get all custom quote groups for a sales quote.
products:
  - Communications
release: "264"
---
# getAll\_QuoteGroup API

Get all custom quote groups for a sales quote.

This API is used with the GetAllQGroupForSQ Vlocity Integration Procedure (VIP) to custom groups for a sales quote based on the SalesQuoteId parameter value.

## URI

```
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