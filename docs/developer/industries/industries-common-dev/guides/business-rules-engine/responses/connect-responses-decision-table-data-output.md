---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cc4c9c94ad55bc068b461cdf81cd73d89976e7215041d19336d9ef71312ce8a1
title: Decision Table Data
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/responses/connect-responses-decision-table-data-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-decision-table-data-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: be1c6fcaa566aa03d9f2603c0438598d829910bf5647d08991ae2245e75b9fa4
products:
  - Industry Solutions
---

# Decision Table Data

Output representation of the status of an action performed.

- Sample Output

  - :
    
    ```nolang
    {
      "errors": [],
      "errorFileId": "string_value"
    }
    ```

| Property Name  | Type     | Description                                                  | Filter Group and Version | Available Version |
| -------------- | -------- | ------------------------------------------------------------ | ------------------------ | ----------------- |
| `error​FileId` | String   | Error code if transaction failed for any reason.             | Small, 62.0              | 62.0              |
| `errors`       | String[] | List of error messages if transaction failed for any reason. | Small, 62.0              | 62.0              |
