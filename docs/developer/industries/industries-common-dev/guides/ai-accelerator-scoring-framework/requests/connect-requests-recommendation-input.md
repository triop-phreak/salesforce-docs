---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f7d2d22a0dd0035ccffdba90c941d3135aec298487e3ed1c2e0998db27b8bd1
title: Recommendation Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-accelerator-scoring-framework/requests/connect-requests-recommendation-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-recommendation-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 01ab4a04d0b2106f5358176ddcbdf86c3faf65cb9656b3350a89fd46ca59886e
products:
  - Industry Solutions
---

# Recommendation Input

Input representation of the recommendation request with Einstein Next Best Action.

## JSON Example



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

## Properties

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
