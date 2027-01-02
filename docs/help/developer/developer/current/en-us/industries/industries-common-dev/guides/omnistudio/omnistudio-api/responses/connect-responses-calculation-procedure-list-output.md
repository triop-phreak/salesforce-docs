---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4e8795b2a674f0117b03cda8b9ac82401f955abce58d824620e02729f635fe56
title: Calculation Procedure List Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/responses/connect-responses-calculation-procedure-list-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-calculation-procedure-list-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 17965b55b3f62febd9d25a4fee7da568ecbc5949dd028b74f2957122a82f1ee1
products:
  - Industry Solutions
---



# Calculation Procedure List Output

Output representation of the expression set result list.

**note:** This API has been deprecated as of API version 55.0. In API version 55.0 and later, use the new [Business APIs in Business Rules Engine](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/business_rules_engine_connect_apis.htm).

- Sample Response

  - :
    
    ```nolang
    {
       "calculationProcedures" : [ {
          "id" : "0k0x0000000008ZAAQ",
          "description" : "Test calculation set",
          "name" : "Expression_Set_1"
       },{
          "id" : "0k0x000000000BQAAY",
          "description" : "Test procedure set",
          "name" : "Expression_Set_2"
       } ],
       "code" : "200",
       "isSuccess" : true,
       "message" : ""
    }
    ```

| Property Name           | Type                                                                                | Description                                   | Filter Group and Version | Available Version |
| ----------------------- | ----------------------------------------------------------------------------------- | --------------------------------------------- | ------------------------ | ----------------- |
| `calculationProcedures` | [Calculation Procedure Output[]](connect-responses-calculation-procedure-output.md) | The list of the expression sets.              | Small, 53.0              | 53.0              |
| `code`                  | String                                                                              | The request response code.                    | Small, 53.0              | 53.0              |
| `message`               | String                                                                              | The request response message.                 | Small, 53.0              | 53.0              |
| `success`               | Boolean                                                                             | Indicates whether the request was successful. | Small, 53.0              | 53.0              |
