---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3c10f5a40f50484b60ef298733351b8492b03fbd012ce1f3627f39ca76d491fe
title: Calculation Procedure Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/responses/connect-responses-calculation-procedure-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-calculation-procedure-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e825cf2ff7c5c7b0db785ec4c56f697a13bb8c26db633332d1f228b40495c133
products:
  - Industry Solutions
---



# Calculation Procedure Output

Output representation of the expression sets details.

**note:** This API has been deprecated as of API version 55.0. In API version 55.0 and later, use the new [Business APIs in Business Rules Engine](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/business_rules_engine_connect_apis.htm).

- Sample Response

  - :
    
    ```nolang
    {
       "calculationProcedures" : [ {
          "id" : "0k0x0000000008ZAAQ",
          "description" : "Test calculation set",
          "name" : "Expression_Set_1"
       }
    }
    ```

| Property Name | Type   | Description                            | Filter Group and Version | Available Version |
| ------------- | ------ | -------------------------------------- | ------------------------ | ----------------- |
| `description` | String | The description of the expression set. | Small, 53.0              | 53.0              |
| `id`          | String | The ID of the expression set record.   | Small, 53.0              | 53.0              |
| `name`        | String | The name of the expression set.        | Small, 53.0              | 53.0              |
