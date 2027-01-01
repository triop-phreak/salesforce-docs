---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 817ac1250bcc7b30599911e4651ac5a75499f6a60181fe2e287a64c013164737
title: removeQM_FromQuoteGroup API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_removeqm_fromquotegroup_api_65340.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_removeqm_fromquotegroup_api_65340.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 85fd9692d0cfcb47934511f87014050c81dbcded3adf54868bb8f42b185c8d01
description: Remove a quote member record from the quote group.
products:
  - Communications
release: "264"
---
# removeQM\_FromQuoteGroup API

Remove a quote member record from the quote group.

This API is used with the RemoveQMFromQuoteGroup Vlocity Integration Procedure (VIP) to remove the specified quote member from the quote group. This API does not delete the quote member from the system.

## URI

```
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