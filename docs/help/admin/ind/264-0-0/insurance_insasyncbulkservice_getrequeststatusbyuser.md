---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1ee235f042a2cb838f463c2fe2ff73c5f24c3b887009a73c586a3b4104522770
title: InsAsyncBulkService:getRequestStatusByUser
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insasyncbulkservice_getrequeststatusbyuser.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insasyncbulkservice_getrequeststatusbyuser.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec1f3c5be21cae85c4c4c04c6edae4710369f318632873ec0c4787b77fb4a3b6
description: Use this service to get the status of async bulk requests and information about the associated async request items.
products:
  - Insurance
release: "264"
---
# InsAsyncBulkService:getRequestStatusByUser

Use this service to get the status of async bulk requests and information about the associated async request items.

Class: `InsAsyncBulkService`

Method: `getRequestStatusByUser`

## How It Works

1. The service takes the userId, accountId, or request names as input.
2. The service then retrieves the active async bulk requests.
3. The service populates the outputMap with the details of the active request.
4. The service then retrieves the data of associated async bulk request item records and populates the `requestItems` node for each async request.
5. If `isAdditionalInfo` flag is set to `true`, then the service adds the **AdditionalInformation** field of each respective async request entity to the outputMap.
6. The service then generates the outputMap.

## Input Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d276740e91">Input</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d276740e94">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d276740e91 ">
              <code>userId</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d276740e94 ">
              <p>Optional</p>
              <p style="margin-bottom:0;">Id of the async bulk request user</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d276740e91 ">
              <code>accountId</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d276740e94 ">
              <p>Optional</p>
              <p style="margin-bottom:0;">Id of the async bulk request account</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d276740e91 ">
              <code>names</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d276740e94 ">
              <p>Optional</p>
              <p style="margin-bottom:0;">List of async bulk request names</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d276740e91 ">
              <code>isAdditionalInfo</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d276740e94 ">
              <p>Optional</p>
              <p style="margin-bottom:0;">If <code>isAdditionalInfo</code> is set to <code>true</code>, then the <strong class="uicontrol">AdditionalInfo</strong> field of respective async request entity is added to the outputMap.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

Here's the sample input JSON when `isAdditionalInfo` parameter is set to `false`:

```json
{      
    "userId": "0rfxx000000001dAAA",
    "accountId": "001xx000000001dAAA",
    "names" : ["Insurance_Enrollment"],
    "isAdditionalInfo": false
}
```

## Output JSON

Here's the sample output JSON when `isAdditionalInfo` parameter is set to `false`:

```json

{  
    "requestDetails":[{
            "name": "Insurance_Enrollment",
            "createdDate": "Thu Nov 16 05:23:06 GMT 2023",
            "status": "Completed",
            'jobCount": 3,
            'pendingJobCount": 0,
            "successfulJobCount": 1,
            "failedJobCount": 2,
            "cancelledJobCount": 0,
            "erroredJobCount": 0,
            "requestItems" : [{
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
               }]
             }]
}
```

## Input JSON

Here's the sample input JSON when `isAdditionalInfo` parameter is set to `true`:

```
{      
    "userId": "0rfxx000000001dAAA",
    "accountId": "001xx000000001dAAA",
    "names" : ["Insurance_Enrollment"],
    "isAdditionalInfo": true
}
```

## Output JSON

Here's the sample output JSON when `isAdditionalInfo` parameter is set to `true`:

```json
{        
    "requestDetails":
            [{
            "name": "Insurance_Enrollment",
            "createdDate": "Thu Nov 16 05:23:06 GMT 2023",
            "status": "Completed",
            'jobCount": 3,
            'pendingJobCount": 0,
            "successfulJobCount": 1,
            "failedJobCount": 2,
            "cancelledJobCount": 0,
            "erroredJobCount": 0,
            "additionalInformation":{
                "batchJobDetails":[{
                            "batchJobId":"0mdxx0000000001AAA",
                            "productName":"prod1",
                            "productId":"0rk1000000001dAAA"
                                  }]
                }
            "requestItems" : [{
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
                }]
            }]
}
```