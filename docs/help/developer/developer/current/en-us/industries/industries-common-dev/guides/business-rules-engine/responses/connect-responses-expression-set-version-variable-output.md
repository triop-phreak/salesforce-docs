---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c1689daa0fca9afa2573061325ba2e4537b4bab5888ec2a38479145b00aeb17
title: Expression Set Version Variable
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/responses/connect-responses-expression-set-version-variable-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-expression-set-version-variable-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 06dc10be48b77dcb38a6b413a3aeff9b37e8adae1e5eb831c15ebbe72ea34a3a
products:
  - Industry Solutions
---

# Expression Set Version Variable

Output representation of a variable in an expression set version.

| Property Name    | Type    | Description                                                                                                                                                                                                                                                                                          | Filter Group and Version | Available Version |
| ---------------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `collection`     | Boolean | Indicates whether the variable is a collection (`true`) or not (`false`).                                                                                                                                                                                                                            | Small, 58.0              | 58.0              |
| `data​Type`      | String  | Variable data type for the expression set.<ul><li>`Action​Output`</li><li>`Boolean`</li><li>`Currency`</li><li>`Date`</li><li>`Date​Time`</li><li>`Decision​Matrix`</li><li>`Decision​Table`</li><li>`Numeric`</li><li>`Percent`</li><li>`Sobject`</li><li>`Sub​Expression`</li><li>`Text`</li></ul> | Small, 58.0              | 58.0              |
| `decimal​Places` | Integer | Number of decimal places allowed for the value of the variable.                                                                                                                                                                                                                                      | Small, 58.0              | 58.0              |
| `description`    | String  | Description of the variable.                                                                                                                                                                                                                                                                         | Small, 58.0              | 58.0              |
| `input`          | Boolean | Indicates whether the variable is the input of an expression set version (`true`) or not (`false`).                                                                                                                                                                                                  | Small, 58.0              | 58.0              |
| `lookup​Name`    | String  | API name of the decision matrix, decision table, or subexpression.                                                                                                                                                                                                                                   | Small, 58.0              | 58.0              |
| `lookup​Type`    | String  | Variable lookup type of the expression set.<br>Valid values are:<br><ul><li>`Decision​Matrix`</li><li>`Decision​Table`</li><li>`Sub​Expression`</li></ul>                                                                                                                                            | Small, 58.0              | 58.0              |
| `name`           | String  | Name of the variable.                                                                                                                                                                                                                                                                                | Small, 58.0              | 58.0              |
| `object​Name`    | String  | Name of the object when the variable is of sObject type.                                                                                                                                                                                                                                             | Small, 58.0              | 58.0              |
| `output`         | Boolean | Indicates whether the variable is the output of an expression set version (`true`) or not (`false`).                                                                                                                                                                                                 | Small, 58.0              | 58.0              |
| `result​Step`    | String  | Name of the step that’s producing the value to the variable.                                                                                                                                                                                                                                         | Small, 58.0              | 58.0              |
| `type`           | String  | Variable type of the expression set.<br>Valid values are:<br><ul><li>`Constant`</li><li>`Formula`</li><li>`Variable`</li></ul>                                                                                                                                                                       | Small, 58.0              | 58.0              |
| `value`          | String  | Represents a value in case of a constant variable type and a formula in case of a formula variable type.                                                                                                                                                                                             | Small, 58.0              | 58.0              |
