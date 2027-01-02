---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ec8445799c1c2c1ba82c266e540ffac8fed846ccbf4dcd8b8bce4f23397f3f8
title: Expression Set SubExpression Step Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/requests/connect-requests-expression-set-sub-expression-step.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-expression-set-sub-expression-step.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf09a45be810b856e5fb3fbe0d7221006a42497272f44542ac486a151e477003
products:
  - Industry Solutions
---

# Expression Set SubExpression Step Input

Input representation of a subexpression step in an expression set.

## Root XML tag

`<ExpressionSetSubExpressionStepInput>`

## JSON Example



```nolang

              "subExpression": {
                "expressionSet": "EPC_ExpressionSet_NoVersions"
              }
```

## Properties

| Name             | Type   | Description                                                    | Required or Optional | Available Version |
| ---------------- | ------ | -------------------------------------------------------------- | -------------------- | ----------------- |
| `expression​Set` | String | Expression set name that’s used in the subexpression set step. | Required             | 58.0              |
