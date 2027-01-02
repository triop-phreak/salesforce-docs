---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 79581775367d59d61508d556debddb5f86ab71610ec9118e9bc4fe95ffd148c2
title: Explainability Message Templates (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/resources/business-rules-engine/connect-resources-rules-engine-message-templates-list.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-rules-engine-message-templates-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6b5551cb1639a55724ddb6b7a303663e0b3501001b9656e4ed5291b58eeb9532
products:
  - Industry Solutions
---

# Explainability Message Templates (GET)

Retrieves a list of explainability message templates that matches the given search parameters.

## Resource



```nolang
/connect/business-rules/explainability/message-templates
```

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect
/business-rules/explainability/message-templates?messageType=Passed
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

56.0

## Requires Chatter

No

## HTTP Methods

GET

## Request Parameters for GET

**note:** You must specify at least one parameter as part of the GET request.

| Parameter Name | Type    | Description                                                                                                                                                                                                                                                                              | Required or Optional | Available Version |
| -------------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `isDefault`    | Boolean | Specifies whether the message in the explainability message template for an expression set step type is default (`true`) or not (`false`).                                                                                                                                               | Optional             | 56.0              |
| `messageType`  | String  | The message defined for a step when the step result is either passed or failed.                                                                                                                                                                                                          | Optional             | 56.0              |
| `searchKey`    | String  | The keyword used to retrieve the list of templates.                                                                                                                                                                                                                                      | Optional             | 56.0              |
| `stepType`     | String  | The type of expression set step element. <br>Pass one of these values for this field:<br><ul><li>Calculation</li><li>Branch</li><li>Condition</li><li>Decision Matrix Lookup</li><li>Decision Table Lookup</li><li>Aggregation</li><li>Sub Expression</li><li>Business Element</li></ul> | Optional             | 56.0              |

## Response Body for GET

[Message Templates List](https://developer.salesforce.com/docs/industries/responses/connect-responses-message-templates-list-output.md)
