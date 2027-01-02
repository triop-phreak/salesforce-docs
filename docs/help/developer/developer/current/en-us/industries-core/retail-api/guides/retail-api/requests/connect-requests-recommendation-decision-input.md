---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 28b6982c60bafa0c33d41cac766d1f49e54e7b9bf042eb3a3782373874d91ffe
title: Recommendation Decision Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/requests/connect-requests-recommendation-decision-input.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/connect-requests-recommendation-decision-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b1384a6c1bed3e293ba5a7ba41be0360480d115714d48de08a2c6a24f2917db9
products:
  - Consumer Goods
---

# Recommendation Decision Input

Input representation of recommendations details for which recommendation decision is taken.

## JSON Example


```nolang

{  "recommendationDecision": "Accept",
  "recommendationIds": ["9Tuxx0000004Eu0CAE"],
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`recommendation​Decision`|String|The unique identifier of a recommendation decision that is taken for recommendations.|Required|51.0|
|`recommendation​DecisionParams`|Map\<String, String>|The unique identifier of the other parameters that are relevant to process the decision taken.|Optional|51.0|
|`recommendationIds`|String[]|The unique identifier of the recommendations for which the recommendation decision is taken.|Required|51.0|

