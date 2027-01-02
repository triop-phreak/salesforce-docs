---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a82bedc853a39eec128a20674007ea9090e08fa9cf837ac5262f9051746cfb25
title: Expression Set Custom Element Parameter Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/requests/connect-requests-expression-set-custom-element-parameter.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-expression-set-custom-element-parameter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1f829d233bd96459843fa9ad5de5868ff601583d0fbcae27ecac3bc3f5012518
products:
  - Industry Solutions
---

# Expression Set Custom Element Parameter Input

Input representation of a custom element parameter in an expression set.

## Root XML tag

`<ExpressionSetCustomElementParameterInput>`

## JSON Example



```nolang
"parameters": [
              {
                "input": true,
                "name": "Divisor",
                "output": false,
                "value": "v1",
                "type": "Parameter"
              },
              {
                "input": true,
                "name": "Dividend",
                "output": false,
                "value": "v2",
                "type": "Parameter"
              },
              {
                "input": false,
                "name": "Answer",
                "output": true,
                "value": "v3",
                "type": "Parameter"
              }
            ]
```

## Properties

| Name     | Type    | Description                                                                                                                                                                                       | Required or Optional | Available Version |
| -------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `input`  | Boolean | Indicates whether the custom element parameter is an input parameter (`true`) or not (`false`).                                                                                                   | Required             | 58.0              |
| `name`   | String  | Name of the custom element parameter.                                                                                                                                                             | Required             | 58.0              |
| `output` | Boolean | Indicates whether the custom element parameter is an output parameter (`true`) or not (`false`).                                                                                                  | Required             | 58.0              |
| `type`   | String  | Type of custom element parameter. <br>Valid values are:<br><ul><li>`Formula`</li><li>`Literal`</li><li>`Lookup`</li><li>`Parameter`</li><li>`Picklist`</li></ul>The default value is `Parameter`. | Optional             | 58.0              |
| `value`  | String  | Name of the expression set variable.                                                                                                                                                              | Required             | 58.0              |
