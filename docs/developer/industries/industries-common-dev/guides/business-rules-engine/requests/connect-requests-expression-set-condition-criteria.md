---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e9e046bf2c53e68a0fb126cce279520717a32567dae30b428716b5e69c81fc1f
title: Expression Set Condition Criteria Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/requests/connect-requests-expression-set-condition-criteria.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-expression-set-condition-criteria.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 75217c3213ecd2cdd46d7eecc2dc16feb67537f9cb7e97825ca51f326fd32cb5
products:
  - Industry Solutions
---

# Expression Set Condition Criteria Input

Input representation of a condition criteria in an expression set.

## Root XML tag

`<ExpressionSetConditionCriteriaInput>`

## JSON Example



```nolang
"criteria" : [ {
                "operator" : "Equals",
                "sequenceNumber" : 1,
                "sourceFieldName" : "a",
                "value" : "0",
                "valueType" : "Literal"
              } ]
```

## Properties

| Name               | Type    | Description                                                                                                                                                                                                                                                                                                | Required or Optional | Available Version |
| ------------------ | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `operator`         | String  | Condition operator of the expression set.<br>Valid values are:<br><ul><li>`Contains`</li><li>`DoesNot​Contain`</li><li>`Equals`</li><li>`GreaterThan​OrEquals`</li><li>`Greater​Than`</li><li>`IsNot​Null`</li><li>`IsNull`</li><li>`LessThan`</li><li>`LessThan​OrEquals`</li><li>`NotEqual​To`</li></ul> | Required             | 58.0              |
| `sequence​Number`  | Integer | The sequence number of the condition in the advanced condition.                                                                                                                                                                                                                                            | Required             | 58.0              |
| `sourceField​Name` | String  | The expression set version variable associated with the condition criteria.                                                                                                                                                                                                                                | Required             | 58.0              |
| `value`            | String  | The right-hand side of the condition is specified in this field.                                                                                                                                                                                                                                           | Required             | 58.0              |
| `valueType`        | String  | Criteria value type of the expression set.<br>Valid values are:<br><ul><li>`Formula`</li><li>`Literal`</li><li>`Parameter`</li></ul>                                                                                                                                                                       | Required             | 58.0              |
