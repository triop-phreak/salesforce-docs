---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ad51bb0cebd3df20478261f3053d1e30d2f391fdb7c3bce386146cd46480721
title: CloneTo_SalesQLIs API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/esm-developer-guide/guides/enterprise-sales-management/comms-t-cloneto-salesqlis-api-65029.md
canonical_url: https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-cloneto-salesqlis-api-65029.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a13eaaf8b910fbddc0c8702eeeb3a2b1a38bbef1b81c5e9c12e1b78e054134a3
products:
  - Industry Solutions
---

# CloneTo_SalesQLIs API

Clone the working cart quote line items (QLIs) to sales QLIs.

This API is used with the CloneWorkingCartToSalesQLIs Vlocity Integration Procedure (VIP) to copy the working cart QLIs to the sales QLIs.

## URI


```nolang
/services/apexrest/vlocity_cmt/v1/integrationprocedure/CloneTo_SalesQLIs/
```

## HTTP Method

POST

## Request

```
{
  "GroupCartId": "0Q03h000000Tu55CAC",
  "SalesQuoteId": "0Q03h000000Tu4q"
}
```

## Response

```
{
  "SalesQuoteId": "0Q03h000000TpbH"
}
```

