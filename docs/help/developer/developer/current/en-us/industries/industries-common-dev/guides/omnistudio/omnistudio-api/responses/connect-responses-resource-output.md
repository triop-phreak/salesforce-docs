---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a5a31dac165d1ba0a6186402c45614fe00b773b513d7d66830598a4b26d3b25c
title: Resource Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/responses/connect-responses-resource-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-resource-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9864bfa7524d004dbe2ccaa66311ca4c1dc45f9c039614b0ff0b167068643eb9
products:
  - Industry Solutions
---



# Resource Output

Output representation of variables or constants used in the calculation procedure version definition.

**note:** This API has been deprecated as of API version 55.0. In API version 55.0 and later, use the new [Business APIs in Business Rules Engine](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/business_rules_engine_connect_apis.htm).

| Property Name           | Type    | Description                                                                              | Filter Group and Version | Available Version |
| ----------------------- | ------- | ---------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `apiName`               | String  | The API name of the variable or constant.                                                | Small, 53.0              | 53.0              |
| `calculationMatrixName` | String  | The name of the decision matrix record used in the variable or constant.                 | Small, 53.0              | 53.0              |
| `dataType`              | String  | The data type of the variable or constant.                                               | Small, 53.0              | 53.0              |
| `defaultValue`          | String  | The default value of the variable or constant.                                           | Small, 53.0              | 53.0              |
| `displayName`           | String  | The display name of the variable or constant.                                            | Small, 53.0              | 53.0              |
| `id`                    | String  | The ID of the variable or constant.                                                      | Small, 53.0              | 53.0              |
| `isEditable`            | Boolean | Indicates whether the variable or constant is editable.                                  | Small, 53.0              | 53.0              |
| `isUserDefined`         | Boolean | Indicates whether the variable or constant is user-defined.                              | Small, 53.0              | 53.0              |
| `name`                  | String  | The name of the variable or constant.                                                    | Small, 53.0              | 53.0              |
| `precision`             | Integer | The floating-point precision of the variable or constant. The value ranges from 0 to 16. | Small, 53.0              | 53.0              |
| `uiDisplayOrder`        | Integer | Reserved for future use.                                                                 | Small, 53.0              | 53.0              |
