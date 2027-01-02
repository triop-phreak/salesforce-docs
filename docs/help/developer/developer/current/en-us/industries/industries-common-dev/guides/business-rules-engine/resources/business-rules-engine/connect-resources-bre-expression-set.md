---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 422e744d699ba890d94c7fd0cd34e45acecacf1f03b27e23525e4f145e67c873
title: Expression Set Invocation (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/resources/business-rules-engine/connect-resources-bre-expression-set.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-bre-expression-set.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9e3df8f71daf65e8727f37fcb7613d20d0af5bedeefd6a3a05bd0bace1cb0db1
products:
  - Industry Solutions
---

# Expression Set Invocation (POST)

Invokes expression sets in Business Rule Engine.

## Resource



```nolang
/connect/business-rules/expressionSet/{expressionSetName}
```

The {expressionSetName} parameter is the name of the expression set.

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/vXX.X/connect
/business-rules/expressionSet/{expressionSetName}
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

55.0

## Requires Chatter

No

## HTTP Methods

POST

## Request Body for POST

### JSON Example



```nolang
{
  "inputs": [
    {
      "age": "25",
      "state": "CA",
      "PatientId": "001xx000003GYjnAAG"
    }
  ],
  "options": {
    "effectiveDate": "2022-12-03T10:15:30Z",
    "useDatesOnly": "true",
    "actionContextCode": "9QLxx0000004C92GAE",
    "explainabilitySpecName": "ES_One_Explainability"
  }
}
```



```nolang
{
  "inputs": [
    {
      "age": "25",
      "state": "CA",
      "PatientId":"001xx000003GYjnAAG",
      "__actionContextCode":"001xx000003GYjnAAG"
    }
  ],
  "options": {
    "effectiveDate": "2022-12-03T10:15:30Z",
    "useDatesOnly": "true"
  }
}

```

**note:** You can use more than one `actionContextCode` for multiple sets of inputs, passed in a single API call.

### Properties

| Name      | Type                                                                       | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Required or Optional | Available Version |
| --------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `inputs`  | Map\<String, Object>[]                                                     | List of inputs passed to an expression set. An input may contain multiple variables. <br>Note:<br><ul><li>If the expression set uses a field alias as a variable, append Id to the object alias to which the field alias belongs, and pass the ID of the source object linked to the object alias.</li><li>If the expression set uses a context definition, append Id to the context definition developer name and pass the context ID as the value.</li></ul> | Required             | 55.0              |
| `options` | [Expression Set Options Input](https://developer.salesforce.com/docs/industries/requests/connect-requests-options.md) | The options for executing an expression set.                                                                                                                                                                                                                                                                                                                                                                                                                   | Optional             | 55.0              |

## Response Body for POST

[Business Rules Result](https://developer.salesforce.com/docs/industries/responses/connect-responses-business-rules-result.md)
