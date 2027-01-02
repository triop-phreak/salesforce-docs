---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 00b29a77c21e1001ac071a6d5dde329a2018769475e8ab1e16a0324a6f282786
title: Expression Set (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/resources/business-rules-engine/connect-resources-bre-create-expression-set.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-bre-create-expression-set.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 529fd1998a1d142cd1d6b17ba1edeb15811b6ba584d03ab7f06cdc88ad207491
products:
  - Industry Solutions
---

# Expression Set (POST)

Creates an expression set in Business Rules Engine. An expression set performs a series of calculations by using lookup tables and user-defined variables and constants.

## Resource



```nolang
/connect/business-rules/expression-set
```

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect
/business-rules/expression-set
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

58.0

## Requires Chatter

No

## HTTP Methods

POST

## Request Body for POST

### JSON Example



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

### Properties

| Name                  | Type                                                                                        | Description                                                                                                                                                                                                                                                                           | Required or Optional | Available Version |
| --------------------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `apiName`             | String                                                                                      | Unique name of the expression set.                                                                                                                                                                                                                                                    | Required             | 58.0              |
| `context​Definitions` | [Context Definition Input](https://developer.salesforce.com/docs/industries/requests/connect-requests-context-definition-input.md)     | List of context definitions in an expression set.                                                                                                                                                                                                                                     | Optional             | 58.0              |
| `description`         | String                                                                                      | Description of the expression set.                                                                                                                                                                                                                                                    | Optional             | 58.0              |
| `name`                | String                                                                                      | Name of the expression set.                                                                                                                                                                                                                                                           | Required             | 58.0              |
| `usage​Type`          | String                                                                                      | Usage type of the expression set. <br>Valid value is `Bre`. The default value is `Bre`.<br>When Business Rules Engine is enabled for a Salesforce org, the default value is `Bre`. Other usage types may be available to you depending on your industry solution and permission sets. | Required             | 58.0              |
| `versions`            | [Expression Set Version Input](https://developer.salesforce.com/docs/industries/requests/connect-requests-expression-set-version.md)[] | List of the expression set versions.                                                                                                                                                                                                                                                  | Optional             | 58.0              |

## Response Body for POST

[Expression Set Output](https://developer.salesforce.com/docs/industries/responses/connect-responses-expression-set-output.md)
