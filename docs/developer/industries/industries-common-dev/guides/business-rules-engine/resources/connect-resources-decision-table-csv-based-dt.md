---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d9ecfd29b539a78a0fec6d4bc15ac98ee6bb93d542874884358873f77fdf6d7c
title: CSV Based Decision Table (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/resources/connect-resources-decision-table-csv-based-dt.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-decision-table-csv-based-dt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 37995ba2b468793d10c1360c5c16c8e7700253af6dcd3f26c2275ba15ed7c35e
products:
  - Industry Solutions
---

# CSV Based Decision Table (GET)

Fetch paginated data from a CSV based decision table. This resource is responsible for managing rows in a Decision Table.

## Resource



```nolang
/connect/business-rules/decision-table/${decisionTableId}/data
```

## Example for GET



```nolang
https://yourInstance.salesforce.com/services/data/v68.0/connect/business-rules/decision-table/0lDxx0000000001EAA/data?filter=AssetLevel:101
```

## Example for POST



```nolang
https://yourInstance.salesforce.com/services/data/v68.0/connect/business-rules/decision-table/0lDxx0000000001EAA/data
```

## Available Version

62.0

## HTTP Methods

GET POST

## Request Parameters for GET

| Parameter Name | Type    | Description                                                                                                                                                                               | Required or Optional | Available Version |
| -------------- | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `filter`       | String  | Filters applied to rows based on column criteria.                                                                                                                                         | Optional             | 62.0              |
| `limit`        | Integer | Limits the number of records viewed at a time. The default value is `20`.                                                                                                                 | Optional             | 62.0              |
| `offset`       | Integer | Token that represents the page offset for pagination. Use this value with the `pageSize` parameter to indicate where the page starts. The maximum offset is `100` and the default is `0`. | Optional             | 62.0              |

## Response Body for GET

[Decision Table Rows List](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-decision-table-rows-list-output.md)

## Request Body for POST

### JSON Example



```nolang
{
  "rows": [
    {
      "id": "1FIxx0000004CSOGA2",
      "rowData": {
        "City": "City3",
        "AssetLevel": "300"
      },
      "action": "update"
    }
  ]
}

```

### Properties

| Name   | Type                                                                                        | Description                          | Required or Optional | Available Version |
| ------ | ------------------------------------------------------------------------------------------- | ------------------------------------ | -------------------- | ----------------- |
| `rows` | [Decision Table Row Input](https://developer.salesforce.com/docs/industries/industries-common-dev/requests/connect-requests-decision-table-row-list-input.md)[] | List of rows to be updated or added. | Required             | 62.0              |

## Request Parameters for POST

| Parameter Name | Type   | Description | Required or Optional | Available Version |
| -------------- | ------ | ----------- | -------------------- | ----------------- |
| `rows​Input`   | Object |             |                      | 62.0              |

## Response Body for POST

[Decision Table Data](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-decision-table-data-output.md)
