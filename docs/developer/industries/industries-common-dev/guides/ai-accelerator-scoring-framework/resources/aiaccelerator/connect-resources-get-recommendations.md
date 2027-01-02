---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 037dffbb095c84bac02728ac3a803b3b60c64431a7db570fe795043be8e9199c
title: Recommendations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-accelerator-scoring-framework/resources/aiaccelerator/connect-resources-get-recommendations.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-get-recommendations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f43a2ae604a58fc9dae2f7ba85d26b18545b726fb51c4448863f7c2b25ce919
products:
  - Industry Solutions
---

# Recommendations

Get recommendations with Einstein Next Best Action. You can now work on actionable next steps with a unified, synchronized view of real-time score predictions and recommendations.

## Resource



```nolang
/connect/aiaccelerator/recommendations
```

## Example



```nolang
https://{yourInstance}.salesforce.com/services/data/vXX.X/connect​/aiaccelerator/recommendations
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

56.0

## Requires Chatter

No

## HTTP Methods

POST

## Request Body for POST

### JSON Example



```nolang
{
    "usecaseDefinitionName": "ChurnPredictionRealTime",
    "strategyName": "flow_sample",
    "rcmdStrategyParameters": [
      {
       "recordId": "a02xx000001nd0RAAQ",
       "predictionScore": 96
      }
    ],
    "maxRecommendationsCount": 1,
    "recommendationFieldMapping": {}
}

```

### Properties

| Name                              | Type                  | Description                                                                                                                                                        | Required or Optional | Available Version |
| --------------------------------- | --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------- | ----------------- |
| `canPersist​Recommendations`      | Boolean               | Indicates whether the recommendations are persisted (`true`) or not (`false`). The default value is `false`.                                                       | Optional             | 56.0              |
| `isAsync`                         | Boolean               | Indicates whether the execution mode is async (`true`) or not (`false`). The default value is `false`.                                                             | Optional             | 56.0              |
| `max​Recommendations​Count`       | Integer               | The maximum recommendations to request. You can specify a maximum of four recommendations.                                                                         | Optional             | 56.0              |
| `rcmdRecordId​Persistence​Column` | String                | The name of the column from the PrimaryResponse object that persists the recommendation record ID when the `canPersist​Recommendations` property is set to `true`. | Optional             | 56.0              |
| `rcmdStrategy​Parameters`         | Map\<String,Object>[] | The list of parameters to pass to the flow action for the specified strategy to generate recommendations.                                                          | Required             | 56.0              |
| `recommendation​FieldMapping`     | Map\<String, String>  | The field mapping that’s used to store the recommendations when the `canPersist​Recommendations` property is set to `true`.                                        | Optional             | 56.0              |
| `strategyName`                    | String                | The name of the strategy.                                                                                                                                          | Required             | 56.0              |
| `usecase​Definition​Name`         | String                | The API name of the use case definition.                                                                                                                           | Required             | 56.0              |

## Response Body for POST

[Recommendation](https://developer.salesforce.com/docs/industries/responses/connect-responses-recommendation-output.md)
