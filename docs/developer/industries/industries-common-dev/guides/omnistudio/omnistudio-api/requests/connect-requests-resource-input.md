---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e8a136ff533c6427d55f8154d0e9f6dff9dc1c47d2eac9dee1327247524556df
title: Resource Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/requests/connect-requests-resource-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-resource-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 79431b348ea7e9d15240cc5c1b705a38c4028be87957d664f2ab5cd7b3df44e4
products:
  - Industry Solutions
---



# Resource Input

Input representation of the expression set resource (variable or constant).

**note:** This API has been deprecated as of API version 55.0. In API version 55.0 and later, use the new [Business APIs in Business Rules Engine](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/business_rules_engine_connect_apis.htm).

## JSON Example



```nolang
{
   "variables":{
      "details":[ {
         "apiName":"condition_output__1",
         "dataType":"Boolean",
         "defaultValue":"False",
         "id":"0kJxx00000000KzEAI",
         "isEditable":false,
         "isUserDefined":false,
         "name":"condition_output__1"
      } ]
   }
}
"constants":{
   "details":[ {
      "apiName":"SENIOR_CITIZEN_AGE",
      "dataType":"Number",
      "defaultValue":"60",
      "isEditable":true,
      "isUserDefined":true,
      "name":"SENIOR_CITIZEN_AGE",
      "precision":2
   }.]
}
```

## Properties

| Name                    | Type    | Description                                                                                                                                                                           | Required or Optional                                                                                  | Available Version |
| ----------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ----------------- |
| `apiName`               | String  | The API name of the variable or constant.                                                                                                                                             | Required                                                                                              | 53.0              |
| `calculationMatrixName` | String  | The name of the decision matrix used in the variable or constant.                                                                                                                     | Optional                                                                                              | 53.0              |
| `dataType`              | String  | The date type of the variable or constant.<br>Possible values are:<br><ul><li>`Boolean`</li><li>`Currency`</li><li>`Date`</li><li>`Number`</li><li>`Percent`</li><li>`Text`</li></ul> | Required                                                                                              | 53.0              |
| `defaultValue`          | String  | The default value of the variable or constant.                                                                                                                                        | Optional                                                                                              | 53.0              |
| `displayName`           | String  | The display name of the variable or constant that appears in the user interface.                                                                                                      | Optional                                                                                              | 53.0              |
| `id`                    | String  | The ID of the variable or constant.                                                                                                                                                   | Required<br>Note: This field is required for the update request.                                      | 53.0              |
| `isEditable`            | Boolean | Indicates whether the variable or constant is editable.<br>Note: This field is for user-interface use only.                                                                           | Optional                                                                                              | 53.0              |
| `isUserDefined`         | Boolean | Indicates whether the variable or constant is user-defined.                                                                                                                           | Optional                                                                                              | 53.0              |
| `name`                  | String  | The name of the variable or constant.                                                                                                                                                 | Required                                                                                              | 53.0              |
| `precision`             | Integer | The floating-point precision of the variable or constant.                                                                                                                             | Required<br>Note: This field is required when the data type is `number`, `currency`, or `percentage`. | 53.0              |
| `uiDisplayOrder`        | Integer | The display order of the variable or constant in the UI.<br>Note: Reserved for future use.                                                                                            | Optional                                                                                              | 53.0              |
