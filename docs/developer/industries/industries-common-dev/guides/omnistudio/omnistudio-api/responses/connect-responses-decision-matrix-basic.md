---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e15fc620ce707fe7f13c8d2634d819fa476d1f570eda2ef3446c2a274be0229b
title: Decision Matrix Basic
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/responses/connect-responses-decision-matrix-basic.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-decision-matrix-basic.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e955ce7e44a9337199d7d9b35e83c5193eb4d8317c5d04c644ad4bc578eea9b4
products:
  - Industry Solutions
---

# Decision Matrix Basic

Output representation of the decision matrices details.

- Sample Response

  - :
    
    ```nolang
    {
       "decisionMatrices" : [ {
          "id" : "0lIx0000000001TEAQ",
          "name" : "Decision_Matrix_Test1"
       } ],
    }
    ```

| Property Name | Type   | Description                             | Filter Group and Version | Available Version |
| ------------- | ------ | --------------------------------------- | ------------------------ | ----------------- |
| `description` | String | The description of the decision matrix. | Small, 53.0              | 53.0              |
| `id`          | String | The ID of the decision matrix record.   | Small, 53.0              | 53.0              |
| `name`        | String | The name of the decision matrix.        | Small, 53.0              | 53.0              |
