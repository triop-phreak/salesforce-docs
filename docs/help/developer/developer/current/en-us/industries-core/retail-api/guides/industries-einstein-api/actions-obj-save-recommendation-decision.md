---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7acb624b9dd46150df3917737ccff9724eb0fb1cfebed95958e16f7dae83c3dc
title: Save Recommendation Decisions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/industries-einstein-api/actions-obj-save-recommendation-decision.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/actions-obj-save-recommendation-decision.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 15cc933a3c486d6f0e247ae8ec069dc8f1fb4038881491dc82106cd9c0ad900b
products:
  - Consumer Goods
---

# Save Recommendation Decisions

Save visit and task recommendation decisions.

This object is available in API version 51.0 and later for users with a Consumer Goods Cloud license.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/saveRecommendationDecision`

**Formats:** JSON, XML

**HTTP Methods:** GET, HEAD, POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`actionParams`|string|Required parameters based on the action type that are relevant to process a decision.|
|`actionType`|string|Required. Decision made for a recommendation.<br/>The possible values are:<br/><ul><li>`Accept`</li><li>`Reject`</li></ul>|
|`recommendationId`|string|Unique identifier of the recommendation.|

## Outputs

|Input|Type|Description|
|-----|----|-----------|
|`actionMessage`|string|Details about why a recommendation is accepted or rejected.|
|`actionStatus`|string|Indicates whether a recommendation decision succeeded or failed.|

## Example

**Sample Request**

JSON Request Body


```nolang
{
   "inputs": [{
      "recommendationId":"9TuB0000000TN6iKAG",
      "actionType":"Accept",
      "actionParams":{
         "TaskGenerationType":"AIVisitTaskTemplate" //For Consumer Goods Cloud
      }
   }]
}
```

**Sample Response**

JSON Response Body


```nolang
{
   "actionName": "saveRecommendationDecision",
   "errors": null,
   "isSuccess": true,
   "outputValues": {
      "actionStatus": "success",
      "actionMessage": "The visit was scheduled.",
   }
}
```

**Sample Error**

JSON Error Body


```nolang
[{
   "actionName": "saveRecommendationDecision",
   "errors": null,
   "isSuccess": true,
   "outputValues": {
      "actionStatus": "error",
      "actionMessage": "We can’t schedule the recommendation because the recommendation status isn’t Recommended.",
   }
}]

```

