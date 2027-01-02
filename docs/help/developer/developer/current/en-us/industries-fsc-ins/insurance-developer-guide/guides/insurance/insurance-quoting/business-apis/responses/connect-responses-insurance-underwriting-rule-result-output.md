---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 22196c4f229b46c9187eef2e1eebbb7a46b4e47d71aaf3cdd9cb93761e589257
title: Insurance Underwriting Rule Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/responses/connect-responses-insurance-underwriting-rule-result-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-underwriting-rule-result-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0918d523e760de47bf4ae5aa3db1dde23812bd971c3285aa8f2f769791267249
products:
  - Insurance
---

# Insurance Underwriting Rule Result

Underwriting rule evaluation result.

## JSON Example

This example shows a sample response.


```nolang
{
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
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`evaluationFailureTaskGroup`|String|Identifier for the fulfillment task group (FulfillmentStepDefinitionGroup) that runs when the rule result fails. The group defines follow-up tasks for the related fulfillment plan.|Small, 67.0|67.0|
|`evaluationSuccessTaskGroup`|String|Identifier for the fulfillment task group (FulfillmentStepDefinitionGroup) that runs when the rule evaluates successfully. The group defines follow-up tasks for the related fulfillment plan.|Small, 67.0|67.0|
|`isSuccess`|Boolean|Indicates whether the underwriting rule evaluated successfully ( `true`) or not ( `false`). If `isSucess` is `true`, details of the line items on which the rule evaluated successfully are shown.|Small, 63.0|63.0|
|`lineItemDetails`|[Insurance Line Item Details []](connect-responses-insurance-line-item-detail-output.md)|Details of the line items are shown when `isSuccess` is `true`.|Small, 67.0|67.0|
|`lineItemIds`|String[]|IDs of the line items on which the rule executed successfully. Line items on which the rule execution fails aren’t included in the response.<br/>Applicable when [ruleEngineType](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_requests_insurance_underwriting_rule_group_input.htm) is `ConstraintEngine`.|Small, 67.0|67.0|
|`ruleApiName`|String|API name of the dynamic rule.|Small, 63.0|63.0|

