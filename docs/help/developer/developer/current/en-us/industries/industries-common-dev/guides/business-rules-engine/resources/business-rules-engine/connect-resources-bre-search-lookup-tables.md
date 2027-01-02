---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1a49cdd6a412a887e482ca0c12e4b0d52a596d61a8569d06d5c58c18dbe6679c
title: Lookup Tables (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/resources/business-rules-engine/connect-resources-bre-search-lookup-tables.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-bre-search-lookup-tables.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9af9f0f56d1807d6b1194c7a95e66ddbfedfecbfc6942d67fe04196ae2017359
products:
  - Industry Solutions
---

# Lookup Tables (GET)

Retrieve lookup tables.

## Resource



```nolang
/connect/business-rules/lookup-tables
```

## Resource Example



```nolang
https://yourInstance.salesforce.com/services/data/v68.0/connect/business-rules/lookup-tables?searchKey=D&usageType=Bre&lookupTypes=DecisionTable,DecisionMatrix
```



```nolang
https://yourInstance.salesforce.com/services/data/v68.0/connect/business-rules/lookup-tables?searchKey=D&usageType=Bre
```



```nolang
https://yourInstance.salesforce.com/services/data/v68.0/connect/business-rules/lookup-tables?searchKey=D&usageType=Bre&lookupTypes=DecisionTable&businessKnowledgeModelName=ManualDiscount
```

## Available Version

59.0

## Requires Chatter

No

## HTTP Methods

GET

## Request Parameters for GET

| Parameter Name | Type   | Description                                                                                                                                                                                                                                                                        | Required or Optional | Available Version |
| -------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `lookupTypes`  | String | Type of lookup table. Valid values are:<br> <ul><li>`DecisionMatrix`</li><li>`DecisionTable`</li></ul>                                                                                                                                                                             | Optional             | 59.0              |
| `searchKey`    | String | The search text entered by the user to retrieve a list of lookup tables.                                                                                                                                                                                                           | Required             | 59.0              |
| `usageType`    | String | Usage type of the lookup table.<br>Valid value is `Bre`. The default value is `Bre`.<br>When Business Rules Engine is enabled for a Salesforce org, the default value is `Bre`. Other usage types may be available to you depending on your industry solution and permission sets. | Required             | 59.0              |

## Response Body for GET

[Lookup Tables Result List](https://developer.salesforce.com/docs/industries/responses/connect-responses-lookup-tables-result-list.md)
