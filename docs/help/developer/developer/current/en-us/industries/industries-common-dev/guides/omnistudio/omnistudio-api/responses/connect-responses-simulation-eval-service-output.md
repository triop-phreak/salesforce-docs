---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 39a7e536617ec578f7e1d84f00f166822c54a1231633e47cc34263832113306f
title: Simulation Eval Service Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/responses/connect-responses-simulation-eval-service-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-simulation-eval-service-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df38d53cb81bd631508fc85b03bb8822c21fff20a877a22fcc7b6889858e9408
products:
  - Industry Solutions
---



# Simulation Eval Service Output

Output representation of the simulation run on an expression set.

**note:** This API has been deprecated as of API version 55.0. In API version 55.0 and later, use the new [Business APIs in Business Rules Engine](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/business_rules_engine_connect_apis.htm).

- Sample Responses

  - : This is an example of a simulation run pass.

    

    ```nolang
    {
       "executionId":"9QMRN00000004Sn4AI_20230112_091636_a091001d",
       "output":{
          "aggregationResults":{

          },
          "calculationResults":[
             {
                "res":25.00
             }
          ]
       },
       "simulationResults":[
          {
             "datatype":"Number",
             "name":"var1",
             "precision":2,
             "value":"25.00"
          },
          {
             "contextValue":{
                "PolicyDetails":[
                   {
                      "PolicyName":"Policy1",
                      "TotalMember":"100",
                      "PrincipalAmout":"500",
                      "Status":"Active",
                      "TotalPremium":"1500"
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
                      "TotalPremium":"300"
                   }
                ]
             },
             "datatype":"Context",
             "name":"PensionFunds",
             "precision":"",
             "value":""
          }
       ],
       "simulationStepResults":{
          "ListFilter":{
             "isDefaulted":false,
             "stepErrors":{

             },
             "stepInputs":[
                {
                   "name":"PrincipalAmount",
                   "contextValue":[
                      "500",
                      "100",
                      "400"
                   ],
                   "dataType":"Number",
                   "value":""
                },
                {
                   "name":"PolicyName",
                   "contextValue":[
                      "Policy1",
                      "Policy2",
                      "Policy3"
                   ],
                   "dataType":"Text",
                   "value":""
                },
                {
                   "name":"TotalMembers",
                   "contextValue":[
                      "100",
                      "200",
                      "300"
                   ],
                   "dataType":"Number",
                   "value":""
                },
                {
                   "name":"Status",
                   "contextValue":[
                      "true",
                      "true",
                      "false"
                   ],
                   "dataType":"Boolean",
                   "value":""
                }
             ]
          },
          "stepResults":[
             {
                "datatype":"Number",
                "name":"filter_output_total_items",
                "value":"3"
             },
             {
                "datatype":"Number",
                "name":"filter_output_filtered_items",
                "value":"2"
             },
             {
                "name":"filter_output",
                "datatype":"Boolean",
                "contextValue":[
                   true,
                   false,
                   true
                ],
                "value":""
             }
          ]
       },
       "Calculation":{
          "explainabilityMessage":{
             "message":"Pass calculation msg",
             "showConditionDetails":false,
             "showOnlyExecutedPathMessage":true,
             "templateId":"8U8D20000004C9DKAU"
          },
          "isDefaulted":false,
          "stepErrors":{

          },
          "stepInputs":[
             {
                "name":"PrincipalAmount",
                "contextValue":[
                   "500",
                   "100"
                ],
                "dataType":"Number",
                "value":""
             },
             {
                "name":"TotalMembers",
                "contextValue":[
                   "100",
                   "200"
                ],
                "dataType":"Number",
                "value":""
             }
          ],
          "stepResults":[
             {
                "name":"TotalPremium",
                "contextValue":[
                   "1500",
                   "300"
                ],
                "dataType":"Number",
                "value":""
             }
          ]
       }
    }
    ```

    This is an example of a simulation run failure.

    

    ```nolang
    {
       "error" : {
          "errorCode" : "",
          "errorMsg" : "localized error msg",
          "errorDetail" : "" // stacktrace
       }
    }
    ```

| Property Name           | Type                                                                                              | Description                                                                    | Filter Group and Version | Available Version |
| ----------------------- | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | ------------------------ | ----------------- |
| `error`                 | [Simulation Error Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-simulation-error-output.md)                           | Error details of the simulation, if any.                                       | Small, 53.0              | 53.0              |
| `executionId`           | String                                                                                            | Execution ID generated after a successful request.                             | Small, 53.0              | 53.0              |
| `output`                | [Simulation Runtime Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-simulation-runtime-output.md)                       | Results of the expression set from the simulation.                             | Small, 54.0              | 54.0              |
| `simulationResults`     | [Simulation Variable Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-simulation-variable-output.md)[]                   | List of output variables of the simulation.                                    | Small, 53.0              | 53.0              |
| `simulationStepResults` | Map\<String, [Simulation Step Result Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-simulation-step-result-output.md)> | List of steps in the simulation including the inputs and results of each step. | Small, 53.0              | 53.0              |
