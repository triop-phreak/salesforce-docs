---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9d1e53627690018bc062f11755198cc54da5f6417797a9eb555d551e20b93feb
title: Calculation Procedure Variable Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/responses/connect-responses-calculation-procedure-variable-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-calculation-procedure-variable-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6004a15c08a4c965c314bbd38b6115baa9f0914b03f86297bca95ef1a81de1df
products:
  - Industry Solutions
---



# Calculation Procedure Variable Output

Details of the variables of an expression set.

**note:** This API has been deprecated as of API version 55.0. In API version 55.0 and later, use the new [Business APIs in Business Rules Engine](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/business_rules_engine_connect_apis.htm).

- Sample Response

  - :
    
    ```nolang
    {
          "dataType" : "Number",
          "name" : "var2"
    }
    ```

| Property Name | Type   | Description                    | Filter Group and Version | Available Version |
| ------------- | ------ | ------------------------------ | ------------------------ | ----------------- |
| `dataType`    | String | The data type of the variable. | Small, 53.0              | 53.0              |
| `name`        | String | The name of the variable.      | Small, 53.0              | 53.0              |
