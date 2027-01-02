---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2cd2b8ab50c779caef5f41fdcfc01a2b7473195cbe1547762d0f7b6fcd6b93dd
title: Care Plan Benefit Session Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/responses/connect-responses-care-plan-benefit-session-output.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-care-plan-benefit-session-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9c513f2bc0a9b7cb44c679dcfa07f5fcfc82229ae79ee429ee4dd605cab3eeb8
products:
  - Public Sector
---

# Care Plan Benefit Session Output

Output representation of benefits and their associated benefit sessions in a care plan.

## JSON Example


```nolang
{
   "carePlanId":"1spxx0000000001AAA",
   "benefitSessionInfo":{
      "records":[
         {
            "assignmentCount":2,
            "benefitId":"0jixx0000000001AAA",
            "benefitName":"LIHEAP Assistance",
            "sessionEnrolleeInfo":{
               "records":[
                  {
                     "benefitAssignmentId":"0nDxx0000000001EAA",
                     "benefitEndDate":"2023-06-30T19:00:00.000Z",
                     "enrolleeId":"001xx000003GYp9AAG",
                     "enrolleeName":"acc1",
                     "sessionsEnrolled":10
                  },
                  {
                     "benefitAssignmentId":"0nDxx000000003FEAQ",
                     "benefitEndDate":"2023-05-30T19:00:00.000Z",
                     "enrolleeId":"001xx000003GYp9AAG",
                     "enrolleeName":"acc1",
                     "sessionsEnrolled":1
                  }
               ]
            }
         },
         {
            "assignmentCount":2,
            "benefitId":"0jixx0000000001AAA",
            "benefitName":"Child Education",
            "sessionEnrolleeInfo":{
               "records":[
                  {
                     "benefitAssignmentId":"0nDxx0000000001EAA",
                     "benefitEndDate":"2023-06-30T19:00:00.000Z",
                     "enrolleeId":"001xx000003GYp9AAG",
                     "enrolleeName":"acc2",
                     "sessionsEnrolled":1
                  },
                  {
                     "benefitAssignmentId":"0nDxx000000001dEAA",
                     "benefitEndDate":"2022-12-23T20:00:00.000Z",
                     "enrolleeId":"001xx000003GYp9AAG",
                     "enrolleeName":"acc2",
                     "sessionsEnrolled":2
                  }
               ]
            }
         }
      ]
   }
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`benefitSessionInfo`|[Care Plan Benefit Session Info List](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-care-plan-benefit-session-info-list.md)|List of benefits and their associated benefit sessions in a care plan.|Small, 58.0|58.0|
|`carePlanId`|String|ID of the care plan to get details of its associated benefit sessions.|Small, 58.0|58.0|

