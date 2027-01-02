---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 689ed8114535a7f6ea165216575327349c78a808fb70e0284a32efdc358db643
title: Expression Set Aggregation Step Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/requests/connect-requests-expression-set-aggregation-step.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-expression-set-aggregation-step.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e9f763826d93c4efc1eabd65534db7ce58d4cf060ea4a1b633f9183a0ded7caa
products:
  - Industry Solutions
---

# Expression Set Aggregation Step Input

Input representation of an aggregation step in an expression set.

## Root XML tag

`<ExpressionSetAggregationStepInput>`

## JSON Example



```nolang
"aggregation" : {
"aggergatedParameter" : "v1",
"aggregateFunction" : "Sum",
"expression" : "SUM ( v2 )"
}
```

## Properties

| Name                   | Type   | Description                                                                                                                           | Required or Optional | Available Version |
| ---------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `aggergated​Parameter` | String | Expression set version variable that’s present on the right side of the aggregation step.                                             | Required             | 58.0              |
| `aggregate​Function`   | String | Aggregation function of the expression set.<br>Valid values are:<br><ul><li>`Avg`</li><li>`Max`</li><li>`Min`</li><li>`Sum`</li></ul> | Required             | 58.0              |
| `expression`           | String | Expression that’s present on the left side of the aggregation step.                                                                   | Required             | 58.0              |
