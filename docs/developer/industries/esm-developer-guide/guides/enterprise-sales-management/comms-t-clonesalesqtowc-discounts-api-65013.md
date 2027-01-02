---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 09285420b0a9dbd9b5e238c214cc1469f91760b5c39b281e4692ec9737641526
title: CloneSalesQToWC_Discounts API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/esm-developer-guide/guides/enterprise-sales-management/comms-t-clonesalesqtowc-discounts-api-65013.md
canonical_url: https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-clonesalesqtowc-discounts-api-65013.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9efc93cd8c1a70a6b8ecc674a51e52749a0d9e00bc338fc481e8c0096ecf9775
products:
  - Industry Solutions
---

# CloneSalesQToWC_Discounts API

Clone sales quote line items (QLIs) to working cart QLIs with discounts and adjustments.

This API is used with the CloneSalesQToWCWDiscounts Vlocity Integration Procedure (VIP) to copy the sales QLIs to the working cart QLIs, including discounts and adjustments.

## URI


```nolang
/services/apexrest/vlocity_cmt/v1/integrationprocedure/CloneSalesQToWC_Discounts/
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
  "WorkingCartId": "0Q03h000000TpbH"
}
```

