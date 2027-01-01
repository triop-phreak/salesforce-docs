---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e19ff390159a0102fbc779436912a7a483abc7bdd65236ef31dd1cc77b605935
title: AddQMQGToWC_CopyToEQBatch API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_addqmqgtowc_copytoeqbatch_api_64750.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_addqmqgtowc_copytoeqbatch_api_64750.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e04ed4ca300cb9ba91d87813ad3b0b7900b3ada4069122b2a4863fd7288e9259
description: Trigger a batch process to migrate and clone products from the working cart to the enterprise quote.
products:
  - Communications
release: "264"
---
# AddQMQGToWC\_CopyToEQBatch API

Trigger a batch process to migrate and clone products from the working cart to the enterprise quote.

## URI

```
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