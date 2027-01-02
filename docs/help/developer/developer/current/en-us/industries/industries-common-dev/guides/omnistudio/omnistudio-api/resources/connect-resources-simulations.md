---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 36f064f9aff08150d1046d5c09c72d24b4527ccb4a5ea6e86cb75be3941474ff
title: Simulations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/resources/connect-resources-simulations.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-simulations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 59f944114d4352ce445fe49f809300548792ee3efffbbbc1463f4d4806b51e79
products:
  - Industry Solutions
---

# Simulations

Retrieve the input variables of an expression set that are required to run a simulation. Run a simulation. An expression set, also known as calculation procedure, is a group of steps that perform mathematical operations and transformations.

## Resource



```nolang
/connect/omnistudio/evaluation-services/version-definitions/${id}/simulation
```

## Example URI for GET



```nolang
/services/data/v53.0/connect/omnistudio/evaluation-services/version-definitions/a1o5w000002EJPPAA4/simulation
```

## Example URI for PATCH



```nolang
/services/data/v53.0/connect/omnistudio/evaluation-services/version-definitions/a1o5w000002EJPPAA4/simulation
```

## Available Version

53.0

## Requires Chatter

No

## HTTP Methods

GET, PATCH

## Request Parameters for GET

| Parameter Name   | Type    | Description              | Required or Optional | Available Version |
| ---------------- | ------- | ------------------------ | -------------------- | ----------------- |
| `inputVariables` | Boolean | Reserved for future use. | Optional             | 53.0              |

## Response Body for GET

[Simulation Input Variables Result List](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-simulation-input-variables-result-list.md)

## Request Body for PATCH

### JSON Example



```nolang
{
   "input":{
      "variables":[
         {
            "name":"artEstimatedValue",
            "value":"301",
            "datatype":"number"
         },
         {
            "name":"quantity",
            "value":"301",
            "datatype":"number"
         }
      ]
   },
   "contextInput":{
      "name":"PensionFunds",
      "value":{
         "PolicyDetails":[
            {
               "PolicyName":"Policy1",
               "TotalMember":"100",
               "PrincipalAmout":"500",
               "Status":"Active",
               "TotalPremium":"0"
            },
            {
               "PolicyName":"Policy2",
               "TotalMember":"200",
               "PrincipalAmout":"100",
               "Status":"Inactive",
               "TotalPremium":"0"
            },
            {
               "PolicyName":"Policy3",
               "TotalMember":"300",
               "PrincipalAmout":"400",
               "Status":"Active",
               "TotalPremium":"0"
            }
         ]
      }
   },
   "config":{
      "versionInfo":{
         "configurationVersionId":"a1o5w000002EJPPAA4",
         "effectiveDate":"2019-02-13 00:00:00"
      }
   }
}
```

### Properties

| Name           | Type                                                                                     | Description                                    | Required or Optional | Available Version |
| -------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------- | -------------------- | ----------------- |
| `config`       | [Simulation Config Input](https://developer.salesforce.com/docs/industries/industries-common-dev/requests/connect-requests-simulation-config-input.md)       | Configuration details for the simulation.      | Required             | 53.0              |
| `contextInput` | [Simulation Context Input](https://developer.salesforce.com/docs/industries/industries-common-dev/requests/connect-requests-simulation-context-input.md)     | Context details for the simulation.            | Required             | 58.0              |
| `input`        | [Simulation Variable Input[]](../requests/connect-requests-simulation-variable-input.md) | List of input variables to run the simulation. | Required             | 53.0              |

## Response Body for PATCH

[Simulation Eval Service Output](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-simulation-eval-service-output.md)
