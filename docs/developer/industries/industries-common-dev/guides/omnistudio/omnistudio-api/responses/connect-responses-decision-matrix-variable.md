---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a541736073cfb56c6487c2dcfc5c1397b1a7849922777ace6c0dc5bd2819ee41
title: Decision Matrix Variable
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/responses/connect-responses-decision-matrix-variable.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-decision-matrix-variable.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d18197b4b163ea98ed1faf88f32ae1d02c8533c571539126faaaa6a78d2275c
products:
  - Industry Solutions
---

# Decision Matrix Variable

Details of the input or output variables of a decision matrix.

- Sample Response

  - :
    
    ```nolang
    {
          "dataType" : "Text",
          "id" : "0lJx00000000010EAA",
          "name" : "IN2"
       }
    ```

| Property Name | Type   | Description                    | Filter Group and Version | Available Version |
| ------------- | ------ | ------------------------------ | ------------------------ | ----------------- |
| `dataType`    | String | The data type of the variable. | Small, 53.0              | 53.0              |
| `id`          | String | The ID of the variable record. | Small, 53.0              | 53.0              |
| `name`        | String | The name of the variable.      | Small, 53.0              | 53.0              |
