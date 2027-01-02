---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 46c949d05cb4f37042b08977e35102fcb23615ac62067123a02a866fa1205519
title: AddQMQGToWC_CopyToEQ API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/esm-developer-guide/guides/enterprise-sales-management/comms-t-addqmqgtowc-copytoeq-api-64734.md
canonical_url: https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-addqmqgtowc-copytoeq-api-64734.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 820dc4c74a8265db2bf44de8d48e2cb100a676925e841357ea7da4b88aeecce6
products:
  - Industry Solutions
---

# AddQMQGToWC_CopyToEQ API

Add members and a quote group to the working cart and copy it to the enterprise quote.

This API is used with the AddQMQGToWCQLIsCopyToEQ Vlocity Integration Procedure (VIP) to add locations or subscribers and a quote group to the working cart and copy it to the enterprise quote.

## URI


```nolang
/services/apexrest/vlocity_cmt/v1/integrationprocedure/AddQMQGToWC_CopyToEQ/
```

## HTTP Method

POST

## Request


```nopage
{
  "MemberIds": [{
    "Id": "a5X3h000000xugJ"
  },
  {
    "Id": "a5X3h000000xugE"
  }],
  "QuoteGroupIds": [{
    "Id": "a453h000000I0i2"
  },
  {
    "Id": "a453h000000I0i7"
  }],
  "WorkingCartId": "0Q03h000000Yki5CAC",
  "SalesQuoteId": "0Q03h000000YkhlCAC"
}
```

## Response


```nopage
{
  "SalesQuoteId": "0Q03h000000TpbH"
}
```

