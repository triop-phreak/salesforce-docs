---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c52962638670b4d37fba71f79d8f7195fa8149e6ce5faa8d3771e8c3bec36a70
title: Message Templates List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/responses/connect-responses-message-templates-list-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-message-templates-list-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0e37b324a5d1814069d46f158b3c67fd337b23d2537f3f2581ea4c9980d26e5a
products:
  - Industry Solutions
---

# Message Templates List

Output representation of the list of explainability message templates.

## JSON Example



```nolang
{
  "messageTemplates" : [ {
    "expressionSetStepType" : "Branch",
    "id" : "8U8x00000000027CAA",
    "isDefault" : true,
    "message" : "This is Branch Passing Message",
    "name" : "BranchMessageTemplate",
    "resultType" : "Passed"
  }, {
    "expressionSetStepType" : "Calculation",
    "id" : "8U8x00000000022CAA",
    "isDefault" : true,
    "message" : "CalcMessageTemplate PASS",
    "name" : "CalcMessageTemplate",
    "resultType" : "Passed"
  }, {
    "expressionSetStepType" : "Condition",
    "id" : "8U8x0000000002CCAQ",
    "isDefault" : false,
    "message" : "This is Condition Passing Message",
    "name" : "ConditionMessageTemplate",
    "resultType" : "Passed"
  }, {
    "expressionSetStepType" : "MatrixLookup",
    "id" : "8U8x0000000002HCAQ",
    "isDefault" : true,
    "message" : "This is DM passing message",
    "name" : "DMMessageTemplate",
    "resultType" : "Passed"
  }, {
    "expressionSetStepType" : "ReferenceProcedure",
    "id" : "8U8x0000000002MCAQ",
    "isDefault" : true,
    "message" : "This is SubExpression Passing Message",
    "name" : "SubExpressionMessageTemplate",
    "resultType" : "Passed"
  } ]
}

```

## Properties

| Property Name       | Type                                                                              | Description                                                                                              | Filter Group and Version | Available Version |
| ------------------- | --------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `code`              | String                                                                            | The API response code when there’s a failure in retrieving the list of explainability message templates. | Small, 56.0              | 56.0              |
| `isSuccess`         | Boolean                                                                           | Identifies whether the request is successful (`true`) or not (`false`).                                  | Small, 56.0              | 56.0              |
| `message`           | String                                                                            | The error message when there’s a failure in retrieving the list of explainability message templates.     | Small, 56.0              | 56.0              |
| `message​Templates` | [Message Template Detail](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-message-template-detail-output.md) [] | The list of explainability message templates.                                                            | Small, 56.0              | 56.0              |
