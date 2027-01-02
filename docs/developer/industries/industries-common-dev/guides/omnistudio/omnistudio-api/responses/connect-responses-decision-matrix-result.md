---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 36c0efeb824cb01774d022635d6a64f3e6259045ad174ccabb82fe6cd2c6d683
title: Decision Matrix Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/responses/connect-responses-decision-matrix-result.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-decision-matrix-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b67fbefc31781a5ae908dd31cad80684b8d640e3aa44adb7c848b1ac43317024
products:
  - Industry Solutions
---

# Decision Matrix Result

Output representation of the decision matrix details.

- Sample Response

  - :
    
    ```nolang
    {
       "code" : "200",
       "id" : "0lIx0000000000zEAA",
       "inputVariables" : [ {
          "dataType" : "Number",
          "id" : "0lJx0000000000zEAA",
          "name" : "IN1"
       }, {
          "dataType" : "Text",
          "id" : "0lJx00000000010EAA",
          "name" : "IN2"
       }, {
          "dataType" : "Text",
          "id" : "0lJx00000000011EAA",
          "name" : "IN3"
       }, {
          "dataType" : "Text",
          "id" : "0lJx00000000012EAA",
          "name" : "IN4"
       } ],
       "isSuccess" : true,
       "message" : "",
       "name" : "DescisionMatrix2",
       "outputVariables" : [ {
          "dataType" : "Text",
          "id" : "0lJx00000000013EAA",
          "name" : "OUT1"
       }, {
          "dataType" : "Text",
          "id" : "0lJx00000000014EAA",
          "name" : "OUT2"
       } ]
    }
    ```

| Property Name     | Type                                                                        | Description                                          | Filter Group and Version | Available Version |
| ----------------- | --------------------------------------------------------------------------- | ---------------------------------------------------- | ------------------------ | ----------------- |
| `code`            | String                                                                      | The request response code.                           | Small, 53.0              | 53.0              |
| `description`     | String                                                                      | The description of the decision matrix.              | Small, 53.0              | 53.0              |
| `id`              | String                                                                      | The ID of the decision matrix record.                | Small, 53.0              | 53.0              |
| `inputVariables`  | [Decision Matrix Variable[]](connect-responses-decision-matrix-variable.md) | The list of input variables of the decision matrix.  | Small, 53.0              | 53.0              |
| `isSuccess`       | Boolean                                                                     | Indicates whether the request is successful.         | Small, 53.0              | 53.0              |
| `message`         | String                                                                      | The request response message.                        | Small, 53.0              | 53.0              |
| `name`            | String                                                                      | The name of the decision matrix.                     | Small, 53.0              | 53.0              |
| `outputVariables` | [Decision Matrix Variable[]](connect-responses-decision-matrix-variable.md) | The list of output variables of the decision matrix. | Small, 53.0              | 53.0              |
