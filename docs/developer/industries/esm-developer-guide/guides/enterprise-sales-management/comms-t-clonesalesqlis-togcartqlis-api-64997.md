---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cc6aaf8c7f822253c58729b61bc9e7c5f0a0b1c52eeaeca5d8f9d09c1070e20c
title: CloneSalesQLIs_ToGCartQLIs API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/esm-developer-guide/guides/enterprise-sales-management/comms-t-clonesalesqlis-togcartqlis-api-64997.md
canonical_url: https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-clonesalesqlis-togcartqlis-api-64997.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 503a74a4f803c6ca95cac956199ec93faf815687648e84aa108c0aa55de2b3ea
products:
  - Industry Solutions
---

# CloneSalesQLIs_ToGCartQLIs API

Clone sales quote line items (QLIs) to working cart QLIs.

This API is used with the CloneSalesQuoteToWorkingCart Vlocity Integration Procedure (VIP) to copy the sales QLIs to the working cart QLIs.

## URI


```nolang
/services/apexrest/vlocity_cmt/v1/integrationprocedure/CloneSalesQLIs_ToGCartQLIs/
```

## HTTP Method

POST

## Request

```
{
  "SalesQuoteId": "0Q03h000000Tu4q",
  "RootItemIds": [{
    "Id": "0QL3h000000gv5UGAQ"
  },
  {
    "Id": "0QL3h000000gv5eGAA"
  }],
  "MemberId": "a455w000002AMe7AAG"
}
```

## Response

```
{
  "GroupCartId": "0Q03h000000TpbH"
}
```

