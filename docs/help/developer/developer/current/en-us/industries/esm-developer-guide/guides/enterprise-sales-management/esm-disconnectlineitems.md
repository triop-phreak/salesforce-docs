---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 311f9c72ab9816d3fd525f88f9cf3c5d15885571aae366d56e66d1bf7a16d29c
title: ESM_DisconnectLineItems
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/esm-developer-guide/guides/enterprise-sales-management/esm-disconnectlineitems.md
canonical_url: https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/esm-disconnectlineitems.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a2ee67dad579e8f30aa77232b0835c6a8dced9f1604bbf40ea4e37578aa0e923
products:
  - Industry Solutions
---

# ESM_DisconnectLineItems

Disconnects one or more quote line items from the sales quote.

## URI


```nolang
/services/apexrest/vlocity_cmt/v1/integrationprocedure/ESM_DisconnectLineItems
```

## HTTP Method

POST

## Request


```nopage
{
    "RootItemIds": [
        {
            "Id": "0QLHs00000880GnOAI"
        }
    ],
    "SalesQuoteId": "0Q0Hs000003odTpKAI",
    "actionType": "Disconnect"
}
```

## Response


```nopage
{}
```

