---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5b625239eda0762b8f9ddb4c8b6f0bfcee94af80378234d3c59a60b5276c0c03
title: Calculation Procedure Version Definition (Save As, Update)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/resources/connect-resources-save-update-calc-procedure-version.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-save-update-calc-procedure-version.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 57c31b0d9ea1b5d1300b06a33d0af409ba40284935cc1e0e3f8f641150ffaaea
products:
  - Industry Solutions
---

# Calculation Procedure Version Definition (Save As, Update)

Update the details of an expression set (also known as calculation procedure) version record. Save an expression set version record as a new expression set version record.

## Resource



```nolang
/connect/omnistudio/evaluation-services/version-definitions
```

## Available Version

53.0

## Requires Chatter

No

## HTTP Methods

POST

## Request Body for POST

### JSON Example

Specify the version record ID or `CLONE` in the `versionId` field to either update an existing expression set version record or save the expression set version record as a new expression set version record.



```nolang
{
   "calculationProcedureId":"0k0xx00000000HlAAI",
   "code":"200",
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
   },
   "enabled":false,
   "isSuccess":true,
   "message":"",
   "name":"rule3 V1",
   "rank":1,
   "root":{
      "steps":[
         "0mqxx00000000UfAAI"
      ]
   },
   "startDate":"2021-08-04T08:57:23.000Z",
   "step":{
      "details":{
         "0mqxx00000000UfAAI":{
            "childStepIds":[],
            "conditionsExpressionText":"age == SENIOR_CITIZEN_AGE",
            "conditionsUiFormattedText":"{\"bypass\":[]}",
            "id":"0mqxx00000000UfAAI",
            "inputVariablesFormatText":"[{\"name\":\"age\",\"dataType\":\"Number\",\"alias\":\"age\"}]",
            "isResultIncluded":false,
            "name":"Condition",
            "outputVariablesFormatText":"{\"name\":\"condition_output__1\",\"dataType\":\"Boolean\",\"alias\":\"condition_output__1\"}",
            "outputVariablesMappingText":"{\"condition_output__1\":\"condition_output__1\"}",
            "returnMessageValueSet":"{\"true\":\"\",\"false\":\"\"}",
            "stage":"Calculation",
            "stepType":"Condition"
         }
      }
   },
   "variables":{
      "details":[ {
         "apiName":"condition_output__1",
         "dataType":"Boolean",
         "defaultValue":"False",
         "id":"0kJxx00000000KzEAI",
         "isEditable":false,
         "isUserDefined":false,
         "name":"condition_output__1"
      }, {
         "apiName":"age",
         "dataType":"Number",
         "defaultValue":"60",
         "id":"0kJxx00000000L0EAI",
         "isEditable":true,
         "isUserDefined":true,
         "name":"age",
         "precision":2
      } ]
   },
   "versionId":"0k1xx00000000KzAAI",
   "versionNumber":1
}
```

### Properties

| Name                     | Type                                                                                                               | Description                                                                                                                                                                                          | Required or Optional | Available Version |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `calculationProcedureId` | String                                                                                                             | The ID of the expression-set record that you want to update the definition details for or save as a new version definition record.                                                                   | Optional             | 53.0              |
| `constants`              | [Calculation Procedure Resource](https://developer.salesforce.com/docs/industries/industries-common-dev/requests/connect-requests-resource-input.md)[]                                 | The constant values passed in the expression set version record.                                                                                                                                     | Optional             | 53.0              |
| `description`            | String                                                                                                             | The description of the expression set version record.                                                                                                                                                | Optional             | 53.0              |
| `enabled`                | Boolean                                                                                                            | Indicates whether the expression set version record is active (`true`) for execution or not (`false`). The default is `false`.<br>Note: This field must be false with the update or save as request. | Optional             | 53.0              |
| `endDate`                | String                                                                                                             | The date and time until when an active expression set version record is in effect.                                                                                                                   | Optional             | 53.0              |
| `name`                   | String                                                                                                             | The name of the expression set version record.                                                                                                                                                       | Optional             | 53.0              |
| `rank`                   | Integer                                                                                                            | The rank of the expression set version record. When multiple records are in effect, the record that’s ranked higher takes precedence.                                                                | Optional             | 53.0              |
| `root`                   | String[]                                                                                                           | The first steps defined in the expression set version record.                                                                                                                                        | Optional             | 53.0              |
| `startDate`              | String                                                                                                             | The start date and time from when an active expression set version record is in effect.                                                                                                              | Optional             | 53.0              |
| `step`                   | Map\<String, [Calculation Procedure Step Input](https://developer.salesforce.com/docs/industries/industries-common-dev/requests/connect-requests-calculation-procedure-step-input.md)> | The list of steps defined in the expression set version record.                                                                                                                                      | Optional             | 53.0              |
| `variables`              | [Calculation Procedure Resource](https://developer.salesforce.com/docs/industries/industries-common-dev/requests/connect-requests-resource-input.md)[]                                 | The variable values passed in the expression set version record.                                                                                                                                     | Optional             | 53.0              |
| `versionId`              | String                                                                                                             | The ID of the expression set version record.                                                                                                                                                         | Required             | 53.0              |
| `versionNumber`          | Integer                                                                                                            | The version number of the expression set record.                                                                                                                                                     | Optional             | 53.0              |

## Response Body for POST

[Calculation Procedure Version Definition Output](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-calculation-procedure-version-definition-output.md)
