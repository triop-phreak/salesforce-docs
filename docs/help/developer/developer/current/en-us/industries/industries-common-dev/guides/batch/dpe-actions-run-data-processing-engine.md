---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bb060cc94da985fdd43c178ccea907dd0707c255a55816984e2cc819993589e9
title: Data Processing Engine Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/batch/dpe-actions-run-data-processing-engine.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/dpe-actions-run-data-processing-engine.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e02db3fa4f7bb7e868f3b1afbd6c4b89912050ba1fc814bc6f1f43035524db9e
products:
  - Industry Solutions
---

# Data Processing Engine Actions

Run an active Data Processing Engine definition. This action executes a Data Processing Engine definition asynchronously.

A Data Processing Engine definition transforms data from your Salesforce org and writes back the results to your org. For more information about running Data Processing Engine definitions, see [Run a Data Processing Engine Definition](https://help.salesforce.com/articleView?id=task_data_processing_engine_run.htm) in Salesforce Help.

This object is available in API version 51.0 and later.

## Special Access Rules

To know the products and user permissions needed to access this action, See [ product availability](https://help.salesforce.com/s/articleView?id=ind.dpe_editions.htm) and [user permissions](https://help.salesforce.com/s/articleView?id=ind.dpe_setup.htm) for Data Processing Engine.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/custom/dataProcessingEngineAction`

Where XX.X is the latest API version.

**Formats:** JSON

**HTTP Methods:** GET, POST

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

Use the GET method to retrieve input variables of a Data Processing Engine definition. The input variables of each Data Processing Engine definition are unique. The Data Processing Engine action uses the input variables to execute the Data Processing Engine definition and generate a batch job ID.

**note:** You can't use this action to start two simultaneous runs of a definition with the same input variables.

## Outputs

| Output       | Type   | Description                                                                                                                                         |
| ------------ | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `batchJobId` | string | ID of the batch job generated after the request is successful. This ID is used to track the progress of the batch job in Monitor Workflow Services. |

## Usage

**JSON Sample Request to execute PointsAccrual DPE Definition**



```nolang
{
   "PointsAccrual" : {
      "memberTier" : "Gold",
      "minimumPointBalanceRequired" : "50000",
      "pointType" : "non-qualifying"
   }
}
```

**JSON Sample Response**



```nolang
{
   "actionName":"PointsAccrual",
      "errors":null,
      "isSuccess":true,
      "outputValues":{
        "batchJobId":"0lMxx0000A000001EAA"
      }
}
```

## Example

- GET

  - : This example shows how to retrieve input variables of a Data Processing Engine action type.

    

    ```nolang
    curl --include --request GET \
    --header "Authorization: Authorization: Bearer 00DR...xyz" \
    --header "Content-Type: application/json" \
    "https://instance.salesforce.com/services/data/v60.0/actions/custom/dataProcessingEngineAction/newinputvardefn"
    ```

- POST

  - : Here’s a request to retrieve DPE definition

    

    ```nolang
    {
      "inputs": [
        {
          "start_date": "26-09-2023",
          "end_date": "12-12-2023",
          "randomkey": "069SM0000001SgbYAE"
        }
      ]
    }
    ```

    Here’s a response for this action.

    

    ```nolang
    [
      {
        "actionName": "newinputvardefn",
        "errors": null,
        "invocationID": null,
        "isSuccess": true,
        "outputValues": {
          "batchJobId": "0mdSM0000006EJdYAM",
          "accepted": true
        },
        "version": 1
      }
    ]
    ```
