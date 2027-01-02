---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4b6ef1bcc5d7a1da7275ae359c78758d2481800720bdea595b9f666e489b757d
title: Simulation Input Variables Result List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/responses/connect-responses-simulation-input-variables-result-list.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-simulation-input-variables-result-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d3732e5fc23988dd8ec585edd404af4215798244f72173e03431f1c3dcc04511
products:
  - Industry Solutions
---



# Simulation Input Variables Result List

Output representation of the list of input variables of a simulation.

**note:** This API has been deprecated as of API version 55.0. In API version 55.0 and later, use the new [Business APIs in Business Rules Engine](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/business_rules_engine_connect_apis.htm).

- Sample Response

  - :
    
    ```nolang
    {
       "code": "200",
       "message": "",
       "isSuccess": true
       "inputVariables": [
         {
             "DataType": "Number",
             "Name": "medicalPayment",
             "ApiName": "medicalPayment",
             "DefaultValue": "10",
             "LastSimulatedValue": "10",
             "Precision": "1"
          }, {
             "DataType": "Number",
             "ApiName": "dedWaiverFactor",
             "Name": "dedWaiverFactor",
             "DefaultValue": "10",
             "LastSimulatedValue": "15",
             "Precision": "1"
          }
       ]
    }
    ```

| Property Name    | Type                                                                                       | Description                                  | Filter Group and Version | Available Version |
| ---------------- | ------------------------------------------------------------------------------------------ | -------------------------------------------- | ------------------------ | ----------------- |
| `code`           | String                                                                                     | The request response code.                   | Small, 53.0              | 53.0              |
| `inputVariables` | [Simulation Input Variables Basic](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-simulation-input-variable-basic.md)[] | The list of input variables of a simulation. | Small, 53.0              | 53.0              |
| `isSuccess`      | Boolean                                                                                    | Indicates whether the request is successful. | Small, 53.0              | 53.0              |
| `message`        | String                                                                                     | The request response message.                | Small, 53.0              | 53.0              |
