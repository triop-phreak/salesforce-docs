---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 226783eec43ce1b21e9a3da7a718bfa91287225276d0d9788f839524e6bfc57f
title: AddQMQGToWC_CopyToEQBatch API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/esm-developer-guide/guides/enterprise-sales-management/comms-t-addqmqgtowc-copytoeqbatch-api-64750.md
canonical_url: https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-addqmqgtowc-copytoeqbatch-api-64750.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c3781b2c590feb7eb562c55960fbe949b32c22c74c3098d626dbd6340960966e
products:
  - Industry Solutions
---

# AddQMQGToWC_CopyToEQBatch API

Trigger a batch process to migrate and clone products from the working cart to the enterprise quote.

## URI


```nolang
/services/apexrest/vlocity_cmt/v1/integrationprocedure/AddQMQGToWC_CopyToEQBatch/
```

## HTTP Method

POST

## Request

```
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
  "SalesQuoteId": "0Q03h000000YkhlCAC",
  "BatchSize": 20
}
```

## Response

```
{
	"AddToMemberJobId": "SalesforceJobId"
}

```

