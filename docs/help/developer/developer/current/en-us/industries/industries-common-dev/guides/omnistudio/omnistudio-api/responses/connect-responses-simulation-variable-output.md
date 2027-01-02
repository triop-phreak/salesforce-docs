---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 85514bea6bd7c726047cffe61d0170e4bb4ba568838d849134c539ec04ebaae8
title: Simulation Variable Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/responses/connect-responses-simulation-variable-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-simulation-variable-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d80e4edc77f026dccb13ee27a1108447bd557eb689682c073ebbb834bb0c686
products:
  - Industry Solutions
---



# Simulation Variable Output

Output representation of a simulation variable and its value.

**note:** This API has been deprecated as of API version 55.0. In API version 55.0 and later, use the new [Business APIs in Business Rules Engine](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/business_rules_engine_connect_apis.htm).

| Property Name  | Type    | Description                                                                                                                                                               | Filter Group and Version | Available Version |
| -------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `contextValue` | Object  | Context details for running the simulation on an expression set.                                                                                                          | Small, 58.0              | 58.0              |
| `datatype`     |         | The data type of the variable.<br>Possible values are:<br><ul><li>`Boolean`</li><li>`Currency`</li><li>`Date`</li><li>`Number`</li><li>`Percent`</li><li>`Text`</li></ul> | Small, 53.0              | 53.0              |
| `name`         | String  | Name of the variable.                                                                                                                                                     | Small, 53.0              | 53.0              |
| `precision`    | Integer | Precision of the variable.                                                                                                                                                | Small, 54.0              | 54.0              |
| `value`        | String  | Value of the variable.                                                                                                                                                    | Small, 53.0              | 53.0              |
