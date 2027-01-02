---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f4df1cfa6b417aa2339edeb5a834393eb2529f04eec70fa7ed97692ad999df9c
title: Decision Matrix Columns
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/resources/connect-resources-decision-matrix-columns.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-decision-matrix-columns.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f1c30d52986e62505690633f03ae294fd67e03d0f6be190c7ec80dd8a903cdfe
products:
  - Industry Solutions
---

# Decision Matrix Columns

Retrieve a list of or manage columns in a decision matrix. Use this resource to add new columns, or update or delete existing columns in a decision matrix.

## Resource



```nolang
/connect/omnistudio/decision-matrices/${matrixId}/columns
```

## Example



```nolang
/services/data/v53.0/connect/omnistudio/decision-matrices/0lIR000000000u0MAA/columns
```

## Available Version

53.0

## Requires Chatter

No

## HTTP Methods

GET, POST

## Path parameters for GET

| Parameter Name | Type   | Description                           | Required or Optional | Available Version |
| -------------- | ------ | ------------------------------------- | -------------------- | ----------------- |
| `matrixId`     | String | The ID of the decision matrix record. | Required             | 53.0              |

## Response Body for GET

[Decision Matrix Columns Output](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-decision-matrix-columns-output.md)

## Request Body for POST

### JSON Example

Add a column:



```nolang
{
   "columns" : [ {
      "apiName" : "Name",
      "columnType" : "Input",
      "dataType" : "Text",
      "displaySequence" : 4,
      "name" : "Name"
   }]
}
```

Delete a column:



```nolang
{
   "columns" : [ {
      "action" : "delete",
      "id" : "0lJR0000000014bMAA"
   }]
}
```

Update a column:



```nolang
{
   "columns" : [ {
      "id" : "0lJR0000000014hMAA",
      "action" : "update",
      "columnType" : "Input",
      "name" : "First Name"
   }]
}
```

### Properties

| Name      | Type                                                                                     | Description                                                            | Required or Optional | Available Version |
| --------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- | -------------------- | ----------------- |
| `columns` | [Decision Matrix Column Input](https://developer.salesforce.com/docs/industries/industries-common-dev/requests/connect-requests-decision-matrix-column.md)[] | List of columns to be added, updated, or deleted in a decision matrix. | Required             | 53.0              |

## Response Body for POST

[Decision Matrix Output](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-decision-matrix-output.md)
