---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6727cb1b2744e3df572e9f897cc2847a2e6be2d9c6581adf69cff0b234d52037
title: Recommendation Decisions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/resources/connect-resources-recommendation-decisions.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/connect-resources-recommendation-decisions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6129884747d93584b04d0f6fcb33d17fcfcc6df9f9c3a4748b5a5b9a4ca8e7b0
products:
  - Consumer Goods
---

# Recommendation Decisions

Save visit or task recommendation decisions.

## Resource


```nolang
services/data/vXX.X/connect/visit/recommendations/recommendation-decisions
```

## Available Version

51.0

## Requires Chatter

No

## HTTP Methods

POST

## Request Body for POST

### JSON Example


```nolang

{  "recommendationDecision": "Accept",
  "recommendationIds": ["9Tuxx0000004Eu0CAE"],
}
```

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`recommendation​Decision`|String|The unique identifier of a recommendation decision that is taken for recommendations.|Required|51.0|
|`recommendation​DecisionParams`|Map\<String, String>|The unique identifier of the other parameters that are relevant to process the decision taken.|Optional|51.0|
|`recommendationIds`|String[]|The unique identifier of the recommendations for which the recommendation decision is taken.|Required|51.0|

## Response Body for POST

[Recommendation Decisions Output](https://developer.salesforce.com/docs/industries/retail-api/responses/connect-responses-recommendation-decisions-output.md)

### Sample Response Body


```nolang
{
  "recommendationDecisionDetails" : [ {
    "message" : "Visit cannot be created in the past date",
    "isSuccess" : false,
    "recommendationId" : "9Tuxx0000004Eu0CAE"
  },
  {
    "message" : "",
    "isSuccess" : true,
    "recommendationId" : "9Tuxx0000004Eu0CAE"
  }
  ],
  "status" : {
    "code" : "200",
    "message" : "70 out of 80 visits are scheduled."
    “totalRecommendations” : 80
    “successCount: : 70
  }
}
```

