---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f758bc130dd5ebf82176b8633c5f2fc1489aec7f1e010619544d78e04ff6cbaa
title: ESM_BulkDisconnectQuoteLineItems
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/esm-developer-guide/guides/enterprise-sales-management/esm-executebulkdisconnectquotelineitems.md
canonical_url: https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/esm-executebulkdisconnectquotelineitems.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2bc09d0e269c3c33bac24d8bdc9e70dcd6fa2fb6e3196b676ab62f73bd562362
products:
  - Industry Solutions
---

# ESM_BulkDisconnectQuoteLineItems

Enable bulk disconnect of quote line items with configurable pricing and validation options.

## URI


```nolang
/services/apexrest/vlocity_cmt/v1/integrationprocedure/ESM_BulkDisconnectQuoteLineItems
```

## HTTP Method

POST

## Request


```nopage
{
    "quoteId": "0Q0Hs000003odTpKAI",
    "RootItemIds": [
        "0QLHs00000880GsOAI",
        "0QLHs00000880GwOAI"
    ]
}
```

## Response


```nopage
{
    "IPResult": {
        "asyncProcessId": "a0YHs00000HXrzGMAT",
        "asyncProcessName": "Bulk Disconnect for 0Q0Hs000003odTpKAI",
        "referenceId": "0Q0Hs000003odTpKAI_bulk_disconnect_QLIs",
        "code": 202,
        "statusMessage": "Job accepted.",
        "technicalMessage": null,
        "errorCode": "INVOKE-200",
        "error": "OK"
    },
    "errorCode": "INVOKE-200",
    "error": "OK"
}
```

