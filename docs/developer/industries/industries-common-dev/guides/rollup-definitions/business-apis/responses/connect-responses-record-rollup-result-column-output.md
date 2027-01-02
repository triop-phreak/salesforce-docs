---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e9a62a6050ac396540d185bca5798223613609bd94befb7afc318485f582da4
title: Record Rollup Result Column
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/rollup-definitions/business-apis/responses/connect-responses-record-rollup-result-column-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-record-rollup-result-column-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 63f369d4d53107cac3350b17cab596f8274dd8d8acebe492eacec8c718fb55b7
products:
  - Industry Solutions
---

# Record Rollup Result Column

Output representation of the consolidated view of the table column data.

## JSON Example



```nolang

  "columns": [
    {
      "fieldApiName": "Name",
      "displayFormatType": "text",
      "fieldLabel": "Name",
      "sequence": 0,
      "isRedirectionEnabled": true,
      "isSortable": true,
      "isTypeName": true,
      "sortByField": "Name"
    }
  ]
```

## Properties

| Property Name           | Type    | Description                                                                                                                                                                                                                                              | Filter Group and Version | Available Version |
| ----------------------- | ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `displayFormat​Type`    | String  | Data type of the field that represents the column. This data type corresponds to the type recognized by the Lightning data table.                                                                                                                        | Small, 61.0              | 61.0              |
| `fieldApiName`          | String  | API name of the field that represents the column of the table.                                                                                                                                                                                           | Small, 61.0              | 61.0              |
| `fieldLabel`            | String  | Name of the field that represents the column of the table.                                                                                                                                                                                               | Small, 61.0              | 61.0              |
| `isRedirection​Enabled` | Boolean | Indicates whether clicking the column label redirects to the relevant record details page (`true`) or not (`false`). The value is `true` if `fieldApiName` is `Name` or if `displayFormatType` is `reference`, which is a Lookup relation in Salesforce. | Small, 61.0              | 61.0              |
| `sequence`              | Integer | Sequence in which the column appears in the data table.                                                                                                                                                                                                  | Small, 61.0              | 61.0              |
| `isSortable`            | Boolean | Indicates whether the column is sortable (`true`) or not (`false`).                                                                                                                                                                                      | Small, 61.0              | 61.0              |
| `isTypeName`            | Boolean | Indicates whether the field is of type `Name` (`true`) or not (`false`).                                                                                                                                                                                 | Small, 61.0              | 61.0              |
| `sortByField`           | String  | Represents the field that’s used to sort the table.                                                                                                                                                                                                      | Small, 61.0              | 61.0              |
