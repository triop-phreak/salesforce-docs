---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6bd93d7e75641e82fc4d73ad529f362df3db57af47c1922a68419c3ae02f2471
title: Calculation Procedure Detail Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/responses/connect-responses-calculation-procedure-detail-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-calculation-procedure-detail-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: db88f681b7362481a7cc6525abfc70124b81524aa462ca0a3e6ab1de0208de33
products:
  - Industry Solutions
---



# Calculation Procedure Detail Output

Output representation of the expression set details.

**note:** This API has been deprecated as of API version 55.0. In API version 55.0 and later, use the new [Business APIs in Business Rules Engine](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/business_rules_engine_connect_apis.htm).

- Sample Response

  - :
    
    ```nolang
    {
       "code" : "200",
       "id" : "0k0x000000000BQAAY",
       "inputVariables" : [ {
          "dataType" : "Number",
          "name" : "var1"
       } ],
       "isSuccess" : true,
       "message" : "",
       "name" : "RuleWith100Conditions42",
       "outputVariables" : [ {
          "dataType" : "Number",
          "name" : "var2"
       } ]
    }
    ```

| Property Name     | Type                                                                                                  | Description                                         | Filter Group and Version | Available Version |
| ----------------- | ----------------------------------------------------------------------------------------------------- | --------------------------------------------------- | ------------------------ | ----------------- |
| `code`            | String                                                                                                | The request response code.                          | Small, 53.0              | 53.0              |
| `description`     | String                                                                                                | The description of the expression set.              | Small, 53.0              | 53.0              |
| `id`              | String                                                                                                | The ID of the expression set record.                | Small, 53.0              | 53.0              |
| `inputVariables`  | [Calculation Procedure Variable Output[]](connect-responses-calculation-procedure-variable-output.md) | The list of input variables of the expression set.  | Small, 53.0              | 53.0              |
| `isSuccess`       | Boolean                                                                                               | Indicates whether the request is successful.        | Small, 53.0              | 53.0              |
| `message`         | String                                                                                                | The request response message.                       | Small, 53.0              | 53.0              |
| `name`            | String                                                                                                | The name of the expression set.                     | Small, 53.0              | 53.0              |
| `outputVariables` | [Calculation Procedure Variable Output[]](connect-responses-calculation-procedure-variable-output.md) | The list of output variables of the expression set. | Small, 53.0              | 53.0              |
