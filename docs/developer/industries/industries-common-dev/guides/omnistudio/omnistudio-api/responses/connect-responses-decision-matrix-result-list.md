---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 866d30f00680a4187f1eca00a86856256775b84f32208d64343942832d627c9c
title: Decision Matrix Result List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/responses/connect-responses-decision-matrix-result-list.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-decision-matrix-result-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 725b9fa3967999a7162aff7c6318d1c11abfa0e6185da991d39247dfe20057fa
products:
  - Industry Solutions
---

# Decision Matrix Result List

Output representation of the decision matrix result list.

- Sample Response

  - :
    
    ```nolang
    {
       "code" : "200",
       "decisionMatrices" : [ {
          "id" : "0lIx0000000001TEAQ",
          "name" : "Decision_Matrix_Test1"
       }, {
          "id" : "0lIx0000000000pEAA",
          "name" : "Decision_Matrix_Test2”
       }, {
          "id" : "0lIx0000000001OEAQ",
          "name" : "Decision_Matrix_Test3”
       } ],
       "isSuccess" : true,
       "message" : ""
    }
    ```

| Property Name      | Type                                                                  | Description                                   | Filter Group and Version | Available Version |
| ------------------ | --------------------------------------------------------------------- | --------------------------------------------- | ------------------------ | ----------------- |
| `code`             | String                                                                | The request response code.                    | Small, 53.0              | 53.0              |
| `decisionMatrices` | [Decision Matrix Basic[]](connect-responses-decision-matrix-basic.md) | The list of the decision matrices.            | Small, 53.0              | 53.0              |
| `isSuccess`        | Boolean                                                               | Indicates whether the request was successful. | Small, 53.0              | 53.0              |
| `message`          | String                                                                | The request response message.                 | Small, 53.0              | 53.0              |
