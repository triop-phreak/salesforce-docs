---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 962fdb70306349c16f2a67de29561b95b2185f2a1cbf3e56a3bbed4c6e527019
title: Decision Table Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/responses/connect-responses-decision-table-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-decision-table-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 73711870ca7494f4bb4be1e5f6a8f0e33432eb4252782930acd4064a6079f3ad
products:
  - Industry Solutions
---

# Decision Table Output

Output representation of the decision table details.

- JSON example for GET, POST, and PATCH

  - :
    

    ```nolang
    {
       "code":"200",
       "decisionTable":{
          "collectOperator":"Count",
          "conditionCriteria":"1 OR 2 OR 3",
          "conditionType":"Any",
          "decisionResultPolicy":"FirstMatch",
          "doesConsiderNullValue": true,
          "description":"Eligiblity of Products using Qualification Rules",
          "id":"0lDxx00000000BJ",
          "parameters":[
             {
                "fieldName":"IsDeleted",
                "isGroupByField":false,
                "isPriority":false,
                "operator":"Equals",
                "sequence":1,
                "usage":"Input"
             },
             {
                "fieldName":"CreatedById",
                "isGroupByField":false,
                "isPriority":false,
                "usage":"Output"
             },
             {
                "fieldName":"Title",
                "isGroupByField":false,
                "isPriority":false,
                "operator":"Equals",
                "sequence":3,
                "usage":"Input"
             },
             {
                "fieldName":"Id",
                "isGroupByField":false,
                "isPriority":false,
                "operator":"Equals",
                "sequence":2,
                "usage":"Input"
             }
          ],
          "setupName":"Product Qualification eligibility3",
          "sourceCriteria":[

          ],
          "sourceObject":"AccountFeed",
          "sourceType":"SingleSobject",
          "sourceconditionLogic":"1 AND 2 AND 3",
          "status":"Draft"
       },
       "isSuccess":true,
       "message":""
    }
    ```

- JSON example for DELETE

  - :
    
    ```nolang
    {
       "code":"200",
       "isSuccess":true,
       "message":""
    }
    ```

| Property Name   | Type                                                                                      | Description                                                                  | Filter Group and Version | Available Version |
| --------------- | ----------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `code`          | String                                                                                    | Response code from the API request.                                          | Small, 58.0              | 58.0              |
| `decisionTable` | [Decision Table Definition Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-decision-table-definition-output.md) | Details of the decision table definition associated with the decision table. | Small, 58.0              | 58.0              |
| `isSuccess`     | Boolean                                                                                   | Indicates whether the API request is successful (`true`) or not (`false`).   | Small, 58.0              | 58.0              |
| `message`       | String                                                                                    | Error message when the API request fails.                                    | Small, 58.0              | 58.0              |
