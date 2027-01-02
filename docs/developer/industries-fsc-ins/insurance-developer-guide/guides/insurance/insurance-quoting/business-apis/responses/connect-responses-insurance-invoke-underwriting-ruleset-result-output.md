---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fee9101228421257f4856211dfb0cd083a831ffa55f4e7253460baa523a058c8
title: Insurance Invoke Underwriting Rule Set Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/responses/connect-responses-insurance-invoke-underwriting-ruleset-result-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-invoke-underwriting-ruleset-result-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5ebac9276c93baa4595cea8fdc9f3014b9dc65f04e8fad398ccc5f625f6835f3
products:
  - Insurance
---

# Insurance Invoke Underwriting Rule Set Result

Output representation for invoke underwriting rule set result response.

## JSON Example

This example shows a sample success response.


```nolang
{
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
|`productId`|String|ID of the product that's evaluated by the rule set.|Small, 66.0|66.0|
|`evaluationCriteria`|String|Evaluation criteria expression that's used during the rule set evaluation.|Small, 66.0|66.0|
|`ruleResult`|[Insurance Underwriting Rule Results](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-underwriting-rule-result-output.md)[]|List of underwriting rule evaluation results.|Small, 66.0|66.0|
|`isSuccess`|Boolean|Indicates whether the API request is successful ( `true`) or not ( `false`).|Small, 66.0|66.0|

