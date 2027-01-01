---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1bc26803d559daa03af75a4284de1d0829c88d7710d5824ba27005cf9d3d0cce
title: Process Rebate Batch Calculation Jobs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/rebates-api/rebate-actions-process-rebates-batch-calc-job.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/rebate-actions-process-rebates-batch-calc-job.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 890256abc5652946239f50a673ef7fabcca4c7a6f92dae09b1773f4b32b13629
products:
  - Sales Cloud
---

# Process Rebate Batch Calculation Jobs

Process a rebate batch calculation job from the Data Processing Engine.

This object is available in API version 51.0 and later for users with Rebate Management license.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/processRebatesBatchCalculationJob`

Where `XX.X` is the latest API version.

**Formats:** JSON, XML

**HTTP Methods:** GET, HEAD, POST

**Authentication:** `Authorization: Bearer token`

Where `TOKEN` is a variable.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`calcDefinitionId`|ID|Required. The ID of the data processing engine definition record that you want to process.|
|`rebateProgramIds`|array|The list of IDs of the rebate program records that the custom batch calculation job processes.|
|`programRebateTypeIds`|array|The list of IDs of the program rebate type records that the custom batch calculation job processes.|
|`rebateProgramPayoutPeriodIds`|array|The list of IDs of the rebate program payout period records that the custom batch calculation job processes.|
|`rebateProgramMemberIds`|array|The list of IDs of the rebate program member records that the custom batch calculation job processes.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`batchJobId`|ID|The ID of the generated batch job record after the request is successful.|
|`accepted`|boolean|Indicates whether the rebate batch calculation job is accepted.|

## Usage

**Sample Request**

```nolang
{
   "inputs":[{
      "calcDefinitionId": "0lcxx00004000002AAA",
      "rebateProgramIds": ["0htxx00004000002AAA","0htxx00004000002bAA"],
      "programRebateTypeIds": ["0htxx00004000002AAA","0htxx00004000002bAA"],
      "rebateProgramPayoutPeriodIds": ["0htxx00004000002AAA","0htxx00004000002bAA"],
      "rebateProgramMemberIds": ["0htxx00004000002AAA","0htxx00004000002bAA"]
   }]
}
```

**Sample Response**

```nolang
{
   "errors":null,
   "isSuccess":true,
   "outputValues":{ 
      "batchJobId":"0ntxx00004000002AAA",
      }
}
```

