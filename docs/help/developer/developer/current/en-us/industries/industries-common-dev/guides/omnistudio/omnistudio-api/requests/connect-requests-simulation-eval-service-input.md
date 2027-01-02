---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 39676218d31098eef08f381b3840ec13add096faf187495db11d15b154371fe6
title: Simulation Evaluation Service Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/requests/connect-requests-simulation-eval-service-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-simulation-eval-service-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 61b6de8072c659fdae0a708154af2b5752933ebe865b3d36b310f3a28227733c
products:
  - Industry Solutions
---



# Simulation Evaluation Service Input

Input representation to run simulation on an expression set.

**note:** This API has been deprecated as of API version 55.0. In API version 55.0 and later, use the new [Business APIs in Business Rules Engine](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/business_rules_engine_connect_apis.htm).

## Root XML tag

`SimulationEvalServiceInput`

## JSON Example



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

## Properties

| Name           | Type                                                                         | Description                                    | Required or Optional | Available Version |
| -------------- | ---------------------------------------------------------------------------- | ---------------------------------------------- | -------------------- | ----------------- |
| `config`       | [Simulation Config Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-simulation-config-input.md)       | Configuration details for the simulation.      | Required             | 53.0              |
| `contextInput` | [Simulation Context Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-simulation-context-input.md)     | Context details for the simulation.            | Required             | 58.0              |
| `input`        | [Simulation Variable Input[]](connect-requests-simulation-variable-input.md) | List of input variables to run the simulation. | Required             | 53.0              |
