---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f0f4fe0acfc764806e4927901c88cd13d3f332c9a12d4ff13bb5effdc31b932
title: Decision Table Row
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/responses/connect-responses-decision-table-row-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-decision-table-row-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb21383d1a2f4e7bb77badab3896aae9807719b5f8e64482b24456b9481878c0
products:
  - Industry Solutions
---

# Decision Table Row

Output representation to describe the output of a decision table row.

- Sample Output

  - :
    
    ```nolang
    {
      "rows": {
        "id": "1FIxx0000004CCG",
        "rowData": {
          "AssetLevel": "101",
          "City": "city1"
        }
      }
    }
    ```

| Property Name | Type                 | Description                               | Filter Group and Version | Available Version |
| ------------- | -------------------- | ----------------------------------------- | ------------------------ | ----------------- |
| `id`          | String               | ID of the decision table row.             | Small, 62.0              | 62.0              |
| `rowData`     | Map\<String, Object> | Key value pair of the decision table row. | Small, 62.0              | 62.0              |
