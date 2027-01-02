---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1fa5b4e7333ee141c96f830a89b19fd7eba6ac6bef7a199a0d092c7a8710debe
title: Expression Set Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/requests/connect-requests-expression-set-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-expression-set-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 274acbcca1047f4c3c3583dd59963369d9eba26322bb8f8db06a5934be7e6ff5
products:
  - Industry Solutions
---

# Expression Set Input

Input representation of the expression set create and update request.

## Root XML tag

`<ExpressionSetInput>`

## JSON Example



```nolang
{
  "name": "CTX Mapping ES",
  "apiName": "CTX_Mapping_ES_1",
  "description": "...",
  "usageType": "Bre",
  "contextDefinitions": [
    {
      "id": "11Oxx0000006PcLEAU"
    }
  ],
  "versions": [
    {
      "name": "CTX_Mapping_ES_1 V1",
      "apiName": "CTX_Mapping_ES_1_V1",
      "description": "Sample CTX Mapping",
      "startDate": "2022-11-14T20:31:47.000+0000",
      "endDate": "2022-11-14T20:31:47.000+0000",
      "versionNumber": 1,
      "rank": 1,
      "enabled": true,
      "showExplExternally": false,
      "steps": [
        {
          "name": "Condition1",
          "description": "Condition step for conditions w.r.t product",
          "sequenceNumber": 1,
          "resultIncluded": true,
          "stepType": "Condition",
          "conditionExpression": {
            "expression": "productName == 'iPhone' && productColor == 'Red'",
            "resultParameter": "condition_output__1"
          }
        }
      ],
      "variables": [
        {
          "name": "productName",
          "collection": false,
          "dataType": "Text",
          "description": "productName",
          "input": true,
          "output": false,
          "type": "Variable"
        },
        {
          "name": "productColor",
          "collection": false,
          "dataType": "Text",
          "description": "productColor",
          "input": true,
          "output": false,
          "type": "Variable"
        },
        {
          "name": "condition_output__1",
          "dataType": "Boolean",
          "description": "condition_output__1",
          "input": false,
          "output": true,
          "resultStep": "Condition1",
          "type": "Variable"
        }
      ]
    }
  ]
}
```

## Properties

| Name                  | Type                                                                         | Description                                                                                                                                                                                                                                                                           | Required or Optional | Available Version |
| --------------------- | ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `apiName`             | String                                                                       | Unique name of the expression set.                                                                                                                                                                                                                                                    | Required             | 58.0              |
| `context​Definitions` | [Context Definition Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-context-definition-input.md)     | List of context definitions in an expression set.                                                                                                                                                                                                                                     | Optional             | 58.0              |
| `description`         | String                                                                       | Description of the expression set.                                                                                                                                                                                                                                                    | Optional             | 58.0              |
| `name`                | String                                                                       | Name of the expression set.                                                                                                                                                                                                                                                           | Required             | 58.0              |
| `usage​Type`          | String                                                                       | Usage type of the expression set. <br>Valid value is `Bre`. The default value is `Bre`.<br>When Business Rules Engine is enabled for a Salesforce org, the default value is `Bre`. Other usage types may be available to you depending on your industry solution and permission sets. | Required             | 58.0              |
| `versions`            | [Expression Set Version Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-expression-set-version.md)[] | List of the expression set versions.                                                                                                                                                                                                                                                  | Optional             | 58.0              |
