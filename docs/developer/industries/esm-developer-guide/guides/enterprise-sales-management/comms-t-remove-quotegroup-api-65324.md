---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f5b431c18501b5dd6eddaa23baff9b862f05327784b4c3a13c5a7aa593f20dd1
title: Remove_QuoteGroup API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/esm-developer-guide/guides/enterprise-sales-management/comms-t-remove-quotegroup-api-65324.md
canonical_url: https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-remove-quotegroup-api-65324.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2a5939a3bb79637ae84cafc1f08c353dedebb6f4c455beb0b96eb077017f659d
products:
  - Industry Solutions
---

# Remove_QuoteGroup API

Remove the quote group from the enterprise quote.

This API is used with the RemoveQuoteGroup Vlocity Integration Procedure (VIP) to remove the specified quote group from the enterprise quote.

## URI


```nolang
/services/apexrest/vlocity_cmt/v1/integrationprocedure/Remove_QuoteGroup/
```

## HTTP Method

POST

## Request Body

```
{
  "EnterpriseQuoteId": "0Q05w000001xko7",
  "QuoteGroupId": "a455w000001vak5"
}
```

## Response

```
{
  "EnterpriseQuoteId": "0Q05w000001xko7"
}
```

