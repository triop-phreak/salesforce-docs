---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8d36b389211acac5901c888f450de93876b7664e650a0e68b0772309c3edaf76
title: Expression Set Custom Element Step Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/requests/connect-requests-expression-set-custom-element-step.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-expression-set-custom-element-step.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 71e421643e6cd992219162fecc638b43eff241d79806f89a3179d7be08d4ef26
products:
  - Industry Solutions
---

# Expression Set Custom Element Step Input

Input representation of a custom element step in an expression set.

## Root XML tag

`<ExpressionSetCustomElementStepInput>`

## JSON Example



```nolang
 "customElement": {
            "parameters": [
              {
                "input": true,
                "name": "Divisor",
                "output": false,
                "value": "v1"
              },
              {
                "input": true,
                "name": "Dividend",
                "output": false,
                "value": "v2"
              },
              {
                "input": false,
                "name": "Answer",
                "output": true,
                "value": "v3"
              }
            ]
          },
```

## Properties

| Name         | Type                                                                                                           | Description                             | Required or Optional | Available Version |
| ------------ | -------------------------------------------------------------------------------------------------------------- | --------------------------------------- | -------------------- | ----------------- |
| `parameters` | [Expression Set Custom Element Parameter Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-expression-set-custom-element-parameter.md)[] | List of parameters in a custom element. | Required             | 58.0              |
