---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 165f891c0078076a731f4b651ee28e79198b1cc461f3a5707403c38276f56ed7
title: Expression Set Condition Expression Step
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/requests/connect-requests-expression-set-condition-expression-step.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-expression-set-condition-expression-step.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7b7615fb26bfef1ebff8418a1df4cd0b5c55ad350e051350edcde0213d5deff5
products:
  - Industry Solutions
---

# Expression Set Condition Expression Step

Input representation of an expression set condition step.

## Root XML tag

`<ExpressionSetConditionExpressionStepInput>`

## JSON Example



```nolang
"conditionExpression": {
                "expression": "productName == 'iPhone' && City == 'Los Angeles'",
                "resultParameter": "condition_output__1"
              }
```

## Properties

| Name               | Type   | Description                                                             | Required or Optional | Available Version |
| ------------------ | ------ | ----------------------------------------------------------------------- | -------------------- | ----------------- |
| `expression`       | String | Expression that’s defined for the step.                                 | Required             | 58.0              |
| `result​Parameter` | String | Expression set version variable associated with the result of the step. | Required             | 58.0              |
