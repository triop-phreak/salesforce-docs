---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f6fcae9e47db0424bd60fbd0b1d632ad83d9117d98ad37ccbcc2d2537dc59234
title: "Agent Script Reference: Supported Operators"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/agent-script/reference/ascript-ref-operators.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-ref-operators.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 37408dfe38f92a59abef846370a3244e5deeb33be85b89608948174b6969af7b
products:
  - Agentforce
---
# Agent Script Reference: Supported Operators

In Agent Script, you can use these operators.

| Category   | Operator | Description            | Example                                                                                                                                             |
| :--------- | :------- | :--------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------- |
| Comparison | `==`     | Equal to               | `@variables.count == 10`                                                                                                                            |
|            | `!=`     | Not equal to           | `@variables.status != "done"`                                                                                                                       |
|            | `<`      | Less than              | `@variables.age < 18`                                                                                                                               |
|            | `<=`     | Less than or equal     | `@variables.score <= 100`                                                                                                                           |
|            | `>`      | Greater than           | `@variables.count > 0`                                                                                                                              |
|            | `>=`     | Greater than or equal  | `@variables.total >= 50`                                                                                                                            |
|            | `is`     | Identity check         | `@variables.value is None`                                                                                                                          |
|            | `is not` | Negated identity check | `@variables.data is not None`                                                                                                                       |
| Logical    | `and`    | Logical AND            | `@variables.a and @variables.b`                                                                                                                     |
|            | `or`     | Logical OR             | `@variables.x or @variables.y`                                                                                                                      |
|            | `not`    | Logical NOT            | `not @variables.flag`                                                                                                                               |
| Arithmetic | `+`      | Addition               | `@variables.count + 1`                                                                                                                              |
|            | `-`      | Subtraction            | `@variables.total - 5`                                                                                                                              |
| Grouping   | `( )`    | Parentheses            | `(@variables.x or @variables.y) and @variables.z` See [Agent Script Reference: Conditional Expressions](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-ref-expressions.md) for examples. |

**Related Topics**

- [Reasoning Instructions](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-ref-instructions.md)
- [Conditional Expressions](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-ref-expressions.md)
