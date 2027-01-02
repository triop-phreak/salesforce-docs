---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fe0058beaf7bf0ef633fa3b2735011665543f30b78c3fa300f0dc1ff774572d7
title: CloneEQLIsToWC_PriceCopyBackToEQ API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/esm-developer-guide/guides/enterprise-sales-management/comms-t-cloneeqlistowc-pricecopybacktoeq-api-64949.md
canonical_url: https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-cloneeqlistowc-pricecopybacktoeq-api-64949.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2083e9f4021fa54680c06fa61716037ac5d12cea30592035dc4b2520693fb408
products:
  - Industry Solutions
---

# CloneEQLIsToWC_PriceCopyBackToEQ API

Clone enterprise quote line items (QLIs) to working cart, apply pricing, and copy back to the enterprise quote.

This API is used with the CloneEQLIsToWCPriceCopyEQLIs Vlocity Integration Procedure (VIP) to run pricing for enterprise quote line items.

## URI


```nolang
/services/apexrest/vlocity_cmt/v1/integrationprocedure/CloneEQLIsToWC_PriceCopyBackToEQ/
```

## HTTP Method

POST

## Request

```
{
  "SalesQuoteId": "0Q03h000000TuXG",
  "RootItemIds": [{
    "Id": "0QL3h000000Pvy4GAC"
  }]
}
```

## Response

```
{
  "SalesQuoteId": "0Q03h000000TpbH"
}
```

