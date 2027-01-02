---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8cf43243b654a02d4d28ea6c16cb9a6ff79ab0ca1aa0f2837a5b963dc6133c6b
title: Expression Set Options Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/requests/connect-requests-options.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-options.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 19e68fb23192bc9657bd7d450b277ca3bd3d74469bacdbba8a5705986fae2fb9
products:
  - Industry Solutions
---

# Expression Set Options Input

Input representation of the options for executing an expression set.

## JSON Example



```nolang
{
  "inputs": [
    {
      "age": "25",
      "state": "CA",
      "PatientId": "001xx000003GYjnAAG"
    }
  ],
  "options": {
    "effectiveDate": "2022-12-03T10:15:30Z",
    "useDatesOnly": "true",
    "actionContextCode": "9QLxx0000004C92GAE",
    "explainabilitySpecName": "ES_One_Explainability"
  }
}
```

## Properties

| Name                       | Type   | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Required or Optional | Available Version |
| -------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------- | ----------------- |
| `actionContext​Code`       | String | The code of the action context used to log explainability for a specific execution of an expression set.<br>Note: To exclude decision explanations for expression set version steps from action logs, ensure that you exclude the `actionContextCode` and `explainabilitySpecName` properties from the payload.                                                                                                                                                                                  | Optional             | 55.0              |
| `effectiveDate`            | String | The date from which an expression set comes into effect. The date format is yyyy-mm-dd’T’hh:mm:ss’Z. <br>Note: Multiple versions of an expression set can exist with different date ranges. For example, Version 1 is effective before December 2019, and Version 2 is effective from January 2020 to the present. If you specify `effectiveDate` as "2019-03-15T00:00:00Z", Version 1 is executed. If you do not specify `effectiveDate`, the currently active version, Version 2, is executed. | Optional             | 55.0              |
| `explainability​Spec​Name` | String | The name of the explainability specification that is used to log explainability for a specific execution of an expression set.<br>Note: To exclude decision explanations for expression set version steps from action logs, ensure that you exclude the `actionContextCode` and `explainabilitySpecName` properties from the payload.                                                                                                                                                            | Optional             | 55.0              |
| `useDatesOnly`             | String | Specifies that only the date portion (yyyy-mm-dd) of the value of effectiveDate field is to be used at the time of execution.                                                                                                                                                                                                                                                                                                                                                                    | Optional             | 55.0              |
| `versionNumber`            | String | The version number of the expression set version record.                                                                                                                                                                                                                                                                                                                                                                                                                                         | Optional             | 55.0              |
