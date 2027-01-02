---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 76c28ef94fa34615e4838c3e6f64416ed58411520d6e331397cf286dfe19a8da
title: Simulation Input Variable Basic
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/responses/connect-responses-simulation-input-variable-basic.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-simulation-input-variable-basic.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 943c9ac9a27df4d7df63e345687fbc06bb9eb72800fc801513cedd4718782b11
products:
  - Industry Solutions
---



# Simulation Input Variable Basic

Output representation of the details of an input variable of a simulation.

**note:** This API has been deprecated as of API version 55.0. In API version 55.0 and later, use the new [Business APIs in Business Rules Engine](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/business_rules_engine_connect_apis.htm).

| Property Name        | Type   | Description                                                                                                                                                                      | Filter Group and Version | Available Version |
| -------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `apiName`            | String | The API name of the input variable.                                                                                                                                              | Small, 53.0              | 53.0              |
| `dataType`           | String | The data type of the input variable. <br>Possible values are:<br><ul><li>`Boolean`</li><li>`Currency`</li><li>`Date`</li><li>`Number`</li><li>`Percent`</li><li>`Text`</li></ul> | Small, 53.0              | 53.0              |
| `defaultValue`       | String | The default value of the input variable.                                                                                                                                         | Small, 53.0              | 53.0              |
| `lastSimulatedValue` | String | The value of the input variable in the previous simulation.                                                                                                                      | Small, 53.0              | 53.0              |
| `name`               | String | The name of the input variable.                                                                                                                                                  | Small, 53.0              | 53.0              |
| `precision`          | String | The floating point precision of the variable.                                                                                                                                    | Small, 53.0              | 53.0              |
