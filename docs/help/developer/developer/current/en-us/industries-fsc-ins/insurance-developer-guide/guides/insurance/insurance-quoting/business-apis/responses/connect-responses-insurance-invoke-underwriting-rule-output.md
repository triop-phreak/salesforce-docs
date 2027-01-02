---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f9717037fbc09e72dd0ba6d8cd094eb4f5fbab710bc802ca3c407e7d3d07d60
title: Insurance Invoke Underwriting Rule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/responses/connect-responses-insurance-invoke-underwriting-rule-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-invoke-underwriting-rule-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 06888fad4521d01af95c6710c4b407f38b959a6c8b68d49caec66a5f3c3a9611
products:
  - Insurance
---

# Insurance Invoke Underwriting Rule

Output representation for invoke underwriting rule response.

## JSON Example

This example shows a sample success response.


```nolang
{
  "objectId": "0Q0SM0000001uL70AI",
  "objectName": "Quote",
  "stageTransitionName": "Draft To Submitted",
  "fromStage": "Draft",
  "toStage": "Submitted",
  "stageTransitionUnderwritingEvaluationId": "1MjSG000000LCe50AG",
  "isSuccess": false,
  "ruleSetResult": [
    {
      "productId": "01tSM000005OFyGYAW",
      "evaluationCriteria": "1 OR 2",
      "isSuccess": false,
      "ruleResult": [
        {
          "evaluationFailureTaskGroup": "13oSG0000005odiYAA",
          "evaluationSuccessTaskGroup": "13oSG0000005odhYAA",
          "isSuccess": true,
          "lineItemDetails": [
            {
              "id": "0QLSG0000025JvK4AU",
              "productId": "01tSG000008KnvAYAS",
              "productInstanceIdentifier": "AutoSilver"
            }
          ],
          "lineItemIds": [
            "0QLSG0000025JvK4AU"
          ],
          "ruleApiName": "AutoSilverRoot"
        },
        {
          "evaluationFailureTaskGroup": "13oSG0000005ofKYAQ",
          "evaluationSuccessTaskGroup": "13oSG0000005ofJYAQ",
          "isSuccess": false,
          "lineItemDetails": [],
          "lineItemIds": [],
          "ruleApiName": "AutoYearGT2020"
        }
      ]
    }
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Error Response](https://developer.salesforce.com/docs/atlas.en-us.252.0.chatterapi.meta/chatterapi/connect_responses_error_response.htm)|List of errors encountered during the processing of the API request.|Small, 63.0|63.0|
|`fromStage`|String|The from stage.|Small, 63.0|63.0|
|`isSuccess`|Boolean|Indicates whether the API request is successful ( `true`) or not ( `false`).<br/>This parameter is set to `true` when all individual rule set results are successful.|Small, 63.0|63.0|
|`objectId`|String|ID of the quote or insurance policy.|Small, 63.0|63.0|
|`objectName`|String|Name of the object (Quote or Insurance Policy).|Small, 63.0|63.0|
|`ruleSetResult`|[Insurance Underwriting Rule Set Results []](connect-responses-insurance-invoke-underwriting-ruleset-result-output.md)|List of underwriting rule set evaluation results.|Small, 66.0|66.0|
|`stageTransition​Name`|String|ID of the stage transition.|Small, 63.0|63.0|
|`stageTransition​Underwriting​EvaluationId`|String|ID of the underwriting rule evaluation.|Small, 63.0|63.0|
|`toStage`|String|The to stage.|Small, 63.0|63.0|

