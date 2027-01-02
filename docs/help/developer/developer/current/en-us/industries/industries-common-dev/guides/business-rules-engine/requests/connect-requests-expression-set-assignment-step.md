---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 62fff8933a14a329c1a7118bda0f886f5dea974d3d3fe690f8f361ce163623c6
title: Expression Set Assignment Step Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/requests/connect-requests-expression-set-assignment-step.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-expression-set-assignment-step.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a4aaaccb53886b9c8176c899bf6daf9d112fbe5fbed32a7519695b9b1bcdcedb
products:
  - Industry Solutions
---

# Expression Set Assignment Step Input

Input representation of an assignment step in an expression set.

## Root XML tag

`<ExpressionSetAssignmentStepInput>`

## JSON Example



```nolang
"assignment" : {
            "assignedParameter" : "b",
            "expression" : "100"
          }
```

## Properties

| Name                 | Type   | Description                                                                               | Required or Optional | Available Version |
| -------------------- | ------ | ----------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `assigned​Parameter` | String | Expression set version variable that’s present on the right side of the calculation step. | Required             | 58.0              |
| `expression`         | String | Expression that’s present on the left side of the calculation step.                       | Required             | 58.0              |
