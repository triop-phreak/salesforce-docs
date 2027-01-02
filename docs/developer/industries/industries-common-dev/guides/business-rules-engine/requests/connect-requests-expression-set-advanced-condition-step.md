---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e59272d9d6a6bb31a69de1129e6fd6ced5ba0f7bd0fdf7760ca7b0440c42cf17
title: Expression Set Advanced Condition Step Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/requests/connect-requests-expression-set-advanced-condition-step.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-expression-set-advanced-condition-step.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b40b7ba3a22d3a28b3683b25d2d1e7bb031e13b7b96467ac7a11e3977857ae7e
products:
  - Industry Solutions
---

# Expression Set Advanced Condition Step Input

Input representation of an advanced condition step in an expression set.

## Root XML tag

`<ExpressionSetAdvancedConditionStepInput>`

## JSON Example



```nolang
"advancedCondition" : {
            "conditionLogic" : "1",
              "criteria" : [ {
                "operator" : "Equals",
                "sequenceNumber" : 1,
                "sourceFieldName" : "a",
                "value" : "0",
                "valueType" : "Literal"
              } ],
            "resultParameter" : "condition_output__1"
          }
```

## Properties

| Name               | Type                                                                                               | Description                                                                                                                   | Required or Optional | Available Version |
| ------------------ | -------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `condition​Logic`  | String                                                                                             | Condition that’s defined for the advanced condition. For example, if all conditions are met or any of the conditions are met. | Required             | 58.0              |
| `criteria`         | [Expression Set Condition Criteria Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-expression-set-condition-criteria.md)[] | List of condition criteria in an expression set.                                                                              | Required             | 58.0              |
| `result​Parameter` | String                                                                                             | Expression set definition version variable associated with the result of the step.                                            | Required             | 58.0              |
