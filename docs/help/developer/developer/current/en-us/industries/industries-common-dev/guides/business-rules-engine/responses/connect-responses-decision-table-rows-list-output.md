---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3e0967664954ab053d93438b023074fbb9735b79e0317783ad4ee0156ec7338c
title: Decision Table Rows List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/responses/connect-responses-decision-table-rows-list-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-decision-table-rows-list-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f2680b0ef1c7feb38ecb09e7c9a36e441c830ad69150924af8273edac3eb7811
products:
  - Industry Solutions
---

# Decision Table Rows List

Output representation of the rows in relation to the decision table, including current state of pagination.

- Sample Output

  - :
    
    ```nolang
    {
      "rows": [
        {
          "id": "1FIxx0000004CCG",
          "rowData": {
            "AssetLevel": "101",
            "City": "city1"
          }
        }
      ],
      "totalRows": 3
    }
    ```

| Property Name | Type                                                                   | Description                                           | Filter Group and Version | Available Version |
| ------------- | ---------------------------------------------------------------------- | ----------------------------------------------------- | ------------------------ | ----------------- |
| `rows`        | [Decision Table Row](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-decision-table-row-output.md)[] | List of rows returned in response to the API request. | Small, 62.0              | 62.0              |
| `totalRows`   | Integer                                                                | Total number of rows.                                 | Small, 62.0              | 62.0              |
