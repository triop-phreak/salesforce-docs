---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b54ed6f2a68c64e2e32cdec2f460c099e271c26754050923d339f4815e057d69
title: Recommendation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-accelerator-scoring-framework/responses/connect-responses-recommendation-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-recommendation-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e03ea4928bd45e0d2ddc5c8a0d9d238661b27d6740bea22b2f8f5f54f3bf2a06
products:
  - Industry Solutions
---

# Recommendation

Output representation of the recommendation request with Einstein Next Best Action.

## JSON Example



```nolang
{
  "recommendationRecordIds" : [ "0prRM00000001abYAA" ],
  "recommendationStrategyResult" : [ {
    "errors" : [ ],
    "isSuccess" : true,
    "onBehalfOfId" : "a02xx000001nd0RAAQ",
    "recommendations" : [ {
      "acceptanceLabel" : "yes",
      "actionReferenceId" : "301RM0000004tIcYAI",
      "actionReferenceLabel" : "sendingEmailFlow",
      "actionReferenceName" : "sendingEmailFlow",
      "actionStrategyParameters" : [ {
        "name" : "inputRecommendation",
        "type" : "SObject",
        "value" : {
          "attributes" : {
            "type" : "Recommendation",
            "url" : "/services/data/v56.0/sobjects/Recommendation/0prRM00000001abYAA"
          },
          "AcceptanceLabel" : "yes",
          "ActionReference" : "sendingEmailFlow",
          "CreatedById" : "005RM000002WUlIYAW",
          "CreatedDate" : "2022-07-14T20:06:32.000Z",
          "Description" : "Recommendation description",
          "ExternalId" : null,
          "Id" : "0prRM00000001abYAA",
          "ImageId" : null,
          "IsActionActive" : true,
          "IsDeleted" : false,
          "LastModifiedById" : "005RM000002WUlIYAW",
          "LastModifiedDate" : "2022-07-14T20:06:32.000Z",
          "LastReferencedDate" : "2022-07-14T20:06:32.000Z",
          "LastViewedDate" : "2022-07-14T20:06:32.000Z",
          "Name" : "Rcmd2",
          "RecommendationKey" : null,
          "RejectionLabel" : "no",
          "SystemModstamp" : "2022-07-14T20:06:32.000Z"
        }
      }, {
        "name" : "recordId",
        "type" : "String",
        "value" : "a02xx000001nd0RAAQ"
      }, {
        "name" : "contextRecordId",
        "type" : "String",
        "value" : "a02xx000001nd0RAAQ"
      } ],
      "description" : "Recommendation description",
      "id" : "0prRM00000001abYAA",
      "name" : "Recommendation",
      "rejectionLabel" : "no"
    } ],
    "recordId" : "a02xx000001nd0RAAQ"
  } ],
  "status" : {
    "code" : 200,
    "message" : "The request to get recommendations was submitted."
  },
  "strategyName" : "flow_sample",
  "usecaseName" : "ChurnPredictionRealTime"
}
```

## Properties

| Property Name                             | Type                                                                        | Description                                                                                                                                                                    | Filter Group and Version | Available Version |
| ----------------------------------------- | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------ | ----------------- |
| `executionMode​Warning`                   | String                                                                      | The warning when the execution mode isn’t suitable.                                                                                                                            | Small, 56.0              | 56.0              |
| `recommendation​Persistence​ErrorMessage` | String                                                                      | The error message when persisting the recommendations fails.                                                                                                                   | Small, 56.0              | 56.0              |
| `recommendation​RecordIds`                | String[]                                                                    | The list of IDs of the recommendation records that are part of the recommendation result.                                                                                      | Small, 56.0              | 56.0              |
| `recommendation​StrategyResult`           | [Recommendation Strategy Result](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-rcmd-strategy-result.md) | The list of recommendations for each record in the request. Displays a maximum of four recommendations as specified in the `maxRecommendations​Count` property in the request. | Small, 56.0              | 56.0              |
| `requestId`                               | String                                                                      | The ID of the recommendation request that’s used in the async mode of execution to listen to the platform event.                                                               | Small, 56.0              | 56.0              |
| `status`                                  | String                                                                      | The status of the recommendation request.                                                                                                                                      | Small, 56.0              | 56.0              |
| `strategyName`                            | String                                                                      | The name of the strategy.                                                                                                                                                      | Small, 56.0              | 56.0              |
| `usecaseName`                             | String                                                                      | The `usecaseName` property value on the AIUsecaseDefinition object.                                                                                                            | Small, 56.0              | 56.0              |
