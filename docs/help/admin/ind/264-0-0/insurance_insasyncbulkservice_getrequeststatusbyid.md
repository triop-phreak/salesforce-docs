---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8aa94499d1fa00f23386615e8dabd0387571e107590e810a7071445f7534cd68
title: InsAsyncBulkService:getRequestStatusById
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insasyncbulkservice_getrequeststatusbyid.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insasyncbulkservice_getrequeststatusbyid.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c826b1cdfeb2fc3c924a8aca48402f3ff1150c5d06a5832a0b3a21f954876dd
description: Use this service to get the status of the async bulk request and its details associated with the request.
products:
  - Insurance
release: "264"
---
# InsAsyncBulkService:getRequestStatusById

Use this service to get the status of the async bulk request and its details associated with the request.

Class: `InsAsyncBulkService`

Method: `getRequestStatusById`

## How It Works

1. The service takes the Id of insurance async bulk request as input.
2. The service then retrieves the details of async bulk request whose Id is provided as input.
3. The service populates the output map with the request details.
4. If `isAdditionalInfo` paramater is set to `true`, the service adds the **AdditionalInformation** field value of the bulk request to the outputMap.
5. The service then generates the output map.

## Input Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d196781e84">Input</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d196781e87">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d196781e84 ">
              <code>requestId</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d196781e87 ">
              <p>Required</p>
              <p style="margin-bottom:0;">The ID of the insurance async bulk request</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d196781e84 ">
              <code>isAdditionalInfo</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d196781e87 ">
              <p>Optional</p>
              <p style="margin-bottom:0;">If <code>isAdditionalInfo</code> is set to <code>true</code>, then the <strong class="uicontrol">AdditionalInformation</strong> field value of the bulk request is added to the outputMap.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

Here's the sample input JSON when `isAdditionalInfo` is set to `false`:

```json
{      
    "requestId": "0rfxx000000001dAAA",
    "isAdditionalInfo": false
}
```

## Output JSON

Here's the sample output JSON when `isAdditionalInfo` is set to `false`:

```json
{
  "name": "Insurance_Enrollment",
  "createdDate": "Thu Nov 16 05:23:06 GMT 2023",
  "status": "Completed",
  'jobCount": 3,
  'pendingJobCount": 0,
  "successfulJobCount": 1,
  "failedJobCount": 2,
  "cancelledJobCount": 0,
  "erroredJobCount": 0,
  "requestItems" : [
  {
    "status": "Completed",
    "planName": "Dental Premium",
    "batchJobId": "18cSG00000UfdYAE",
    "id": "18cxx0000004DUuAAM"
  },
  {
    "status": "Completed",
    "planName": "VSP Premium",
    "batchJobId": "18cSG00000UfdYAA",
    "id": "18cxx0000004DUuMAA"
  }
  ]
 }
```

## Input JSON

Here's the sample input JSON when `isAdditionalInfo` is set to `true`:

```
{      
    "requestId": "0rfxx000000001dAAA",
    "isAdditionalInfo": true
 
}
```

## Output JSON

Here's the sample output JSON when `isAdditionalInfo` is set to `true`:

```json
{      
  "name": "Insurance_Enrollment",
  "createdDate": "Thu Nov 16 05:23:06 GMT 2023",
  "status": "Completed",
  'jobCount": 3,
  'pendingJobCount": 0,
  "successfulJobCount": 1,
  "failedJobCount": 2,
  "cancelledJobCount": 0,
  "erroredJobCount": 0,  
  "requestItems" : [
    {
        "status": "Completed",
        "planName": "Dental Premium",
        "batchJobId": "18cSG00000UfdYAE",
        "id": "18cxx0000004DUuAAM"
    },
    {
        "status": "Completed",
        "planName": "VSP Premium",
        "batchJobId": "18cSG00000UfdYAA",
        "id": "18cxx0000004DUuMAA"
    }
    ],
  "additionalInformation":{
                               "batchJobDetails":[{
                                    "batchJobId":"0mdxx0000000001AAA",  
                                    "productName":"prod1",                            
                                    "productId":"0rk1000000001dAAA"
                                                 }]
                            }
 
}
```