---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: beec7e9768b40a1aedfc88db0021e44c104201d147dc7f5879696f685ad6fb66
title: Expression Set Lookup Table Step Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/requests/connect-requests-expression-set-lookup-table-step.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-expression-set-lookup-table-step.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f4b146c6877489c1fcf1125f8c5f3021827747599cf2197734086c6d0609ed1
products:
  - Industry Solutions
---

# Expression Set Lookup Table Step Input

Input representation of a lookup table step in an expression set.

## Root XML tag

`<ExpressionSetLookupTableStepInput>`

## JSON Example



```nolang

              "lookupTable": {
                "lookupTableName": "DM_for_test",
                "type": "DecisionMatrix"
              }
```

## Properties

| Name               | Type   | Description                                                                                                                 | Required or Optional | Available Version |
| ------------------ | ------ | --------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `lookup​TableName` | String | Decision matrix or decision table name that’s used in the lookup table step.                                                | Required             | 58.0              |
| `type`             | String | Lookup table type of the expression set.<br>Valid values are:<br><ul><li>`DecisionMatrix`</li><li>`DecisionTable`</li></ul> | Required             | 58.0              |
