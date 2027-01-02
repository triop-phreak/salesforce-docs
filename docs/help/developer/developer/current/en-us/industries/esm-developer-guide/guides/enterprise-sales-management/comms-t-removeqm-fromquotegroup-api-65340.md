---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7b8a3feacef0dbef56fba7e540aa24d2ac9be5d92129276afa0c5361704488ff
title: removeQM_FromQuoteGroup API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/esm-developer-guide/guides/enterprise-sales-management/comms-t-removeqm-fromquotegroup-api-65340.md
canonical_url: https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-removeqm-fromquotegroup-api-65340.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 025feb3fc332966d4fb6ba4408ba354304bfbd07a2bdf88c2f97db4adf935544
products:
  - Industry Solutions
---

# removeQM_FromQuoteGroup API

Remove a quote member record from the quote group.

This API is used with the RemoveQMFromQuoteGroup Vlocity Integration Procedure (VIP) to remove the specified quote member from the quote group. This API does not delete the quote member from the system.

## URI


```nolang
/services/apexrest/vlocity_cmt/v1/integrationprocedure/removeQM_FromQuoteGroup/
```

## HTTP Method

POST

## Request Body

```
{
  "SalesQuoteId": "0Q05w000001xko7",
  "MemberIds": [{
    "Id": "a5X5w000000KWkc"
  },
  {
    "Id": "a5X5w000000KWkd"
  }]
}
```

## Response

```
{
  "SalesQuoteId": "0Q05w000001xko7"
}
```

