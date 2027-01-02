---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bfcb7362213be4ef7d101138c84b6e14560f34739a68d2a40e5083a39aa9acd2
title: Expression Set Version Variable Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/requests/connect-requests-expression-set-version-variable.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-expression-set-version-variable.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5695f354d6423f86062cb8484c4a90969e362aaecd5e94ced751d74ac3ce2832
products:
  - Industry Solutions
---

# Expression Set Version Variable Input

Input representation of a variable in an expression set version.

## Root XML tag

`<ExpressionSetVersionVariableInput>`

## JSON Example



```nolang
          "variables": [
            {
              "collection": false,
              "dataType": "Text",
              "decimalPlaces": 2,
              "description": null,
              "input": true,
              "lookupName": "DM_for_test",
              "lookupType": "DecisionMatrix",
              "name": "City",
              "objectName": null,
              "output": false,
              "resultStep": null,
              "type": "Variable",
              "value": null
            },
            {
              "collection": false,
              "dataType": "Text",
              "decimalPlaces": null,
              "description": null,
              "input": false,
              "lookupName": "DM_for_test",
              "lookupType": "DecisionMatrix",
              "name": "DM_for_test__State",
              "objectName": null,
              "output": true,
              "resultStep": null,
              "type": "Variable",
              "value": null
            },
            {
              "collection": false,
              "dataType": "Text",
              "decimalPlaces": null,
              "description": "productName",
              "input": true,
              "lookupName": null,
              "lookupType": null,
              "name": "productName",
              "objectName": null,
              "output": false,
              "resultStep": null,
              "type": "Variable",
              "value": null
            },
            {
              "collection": false,
              "dataType": "Boolean",
              "decimalPlaces": null,
              "description": "condition_output__1",
              "input": false,
              "lookupName": null,
              "lookupType": null,
              "name": "condition_output__1",
              "objectName": null,
              "output": true,
              "resultStep": "Condition1",
              "type": "Variable",
              "value": null
            }
          ]
```

## Properties

| Name             | Type    | Description                                                                                                                                                                                                                                                                                                                                | Required or Optional | Available Version |
| ---------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------- | ----------------- |
| `collection`     | Boolean | Indicates whether the variable is a collection (`true`) or not (`false`).                                                                                                                                                                                                                                                                  | Optional             | 58.0              |
| `data​Type`      | String  | Data type of the variable in an expression set version.<br>Valid values are:<br><ul><li>`Action​Output`</li><li>`Boolean`</li><li>`Currency`</li><li>`Date`</li><li>`Date​Time`</li><li>`Decision​Matrix`</li><li>`Decision​Table`</li><li>`Numeric`</li><li>`Percent`</li><li>`Sobject`</li><li>`Sub​Expression`</li><li>`Text`</li></ul> | Required             | 58.0              |
| `decimal​Places` | Integer | Number of decimal places allowed for the value of the variable.                                                                                                                                                                                                                                                                            | Optional             | 58.0              |
| `description`    | String  | Description of the variable.                                                                                                                                                                                                                                                                                                               | Optional             | 58.0              |
| `input`          | Boolean | Indicates whether the variable is an input of an expression set version (`true`) or not (`false`).                                                                                                                                                                                                                                         | Optional             | 58.0              |
| `lookup​Name`    | String  | API name of the decision matrix, decision table, or subexpression.                                                                                                                                                                                                                                                                         | Optional             | 58.0              |
| `lookup​Type`    | String  | Lookup type of the variable in an expression set version.<br>Valid values are:<br><ul><li>`Decision​Matrix`</li><li>`Decision​Table`</li><li>`Sub​Expression`</li></ul>                                                                                                                                                                    | Optional             | 58.0              |
| `name`           | String  | Name of the variable.                                                                                                                                                                                                                                                                                                                      | Required             | 58.0              |
| `object​Name`    | String  | Name of the object when the variable is of the sObject type.                                                                                                                                                                                                                                                                               | Optional             | 58.0              |
| `output`         | Boolean | Indicates whether the variable is output of an expression set version (`true`) or not (`false`).                                                                                                                                                                                                                                           | Optional             | 58.0              |
| `result​Step`    | String  | Name of the step that’s assigning the value to this variable.                                                                                                                                                                                                                                                                              | Optional             | 58.0              |
| `type`           | String  | Type of the variable in an expression set.<br>Valid values are:<br><ul><li>`Constant`</li><li>`Formula`</li><li>`Variable`</li></ul>                                                                                                                                                                                                       | Required             | 58.0              |
| `value`          | String  | Represents a value for a constant variable type and represents a formula for a formula variable type.                                                                                                                                                                                                                                      | Optional             | 58.0              |
