---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8f5300155a55e14ebe4c08e4d1f2ed9bb2634671e615dc9f8920e952483e9b2c
title: Decision Matrix Version Rows
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/resources/connect-resources-decision-matrix-version-rows.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-decision-matrix-version-rows.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e7e43e22d8c3604eb9a6ca98030f12dc19d46abba2ae5015020c2d240826421e
products:
  - Industry Solutions
---

# Decision Matrix Version Rows

Retrieve a paginated list of or manage rows in a decision matrix version. Use this resource to add new rows, or update or delete existing rows in a decision matrix version.

## Resource



```nolang
/connect/omnistudio/decision-matrices/${matrixId}/versions/${versionId}/rows
```

## Example



```nolang
/services/data/v53.0/connect/omnistudio/decision-matrices/0lIR000000000u0MAA
/versions/0lNR000000000rFMAQ/rows
```

## Available Version

53.0

## Requires Chatter

No

## HTTP Methods

GET, POST

## Path parameters for GET

| Parameter Name | Type   | Description                                   | Required or Optional | Available Version |
| -------------- | ------ | --------------------------------------------- | -------------------- | ----------------- |
| `matrixId`     | String | The ID of the decision matrix record.         | Required             | 53.0              |
| `versionId`    | String | The ID of the decision matrix version record. | Required             | 53.0              |

## Request Parameters for GET

| Parameter Name | Type    | Description                                                                                                                                                      | Required or Optional | Available Version |
| -------------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `file`         | Boolean | Indicates whether to get the rows by generating a CSV file for downloading (`true`) or fetching the rows in JSON format (`false`). The default value is `false`. | Optional             | 53.0              |

## Response Body for GET

[Decision Matrix Rows Output](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-decision-matrix-rows-output.md)

## Request Body for POST

### JSON Example

Add a row:



```nolang
{
  "rows": [
    {
      "rowData": {
        "Age": "45",
        "Gender": "F",
        "Premium": "2000"
      }
    }
  ]
}

```

Delete a row:



```nolang
{
  "rows": [
    {
      "id": "a1j5w000006D04uAAC",
      "action": "delete",
      "rowData": {
        "Age": "45",
        "Gender": "F",
        "Premium": "2000"
      }
    }
  ]
}

```

Update a row:



```nolang
{
  "rows": [
    {
      "id": "a1j5w000006D04uAAC",
      "action": "update",
      "rowData": {
        "Age": "45",
        "Gender": "F",
        "Premium": "1500"
      }
    }
  ]
}

```

Add row using a CSV file:



```nolang
{
   "fileId" : "f1j5w000005D04uFGC"
}
```

### Properties

| Name     | Type                                                                                     | Description                                                                                                                                                                                                                                                  | Required or Optional                                                                       | Available Version |
| -------- | ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ----------------- |
| `fileId` | String                                                                                   | The ID of the [Content Document Version](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contentversion.htm) that contains the rows details to be added or updated in a decision matrix version. | Optional<br>Note: This field is required if you’re using a CVS file to add or update rows. | 53.0              |
| `rows`   | [Decision Matrix Row Input](https://developer.salesforce.com/docs/industries/industries-common-dev/requests/connect-requests-decision-matrix-row-input.md)[] | List of rows to be added, updated, or deleted in a decision matrix version.                                                                                                                                                                                  | Required                                                                                   | 53.0              |

## Response Body for POST

[Decision Matrix Output](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-decision-matrix-output.md)
