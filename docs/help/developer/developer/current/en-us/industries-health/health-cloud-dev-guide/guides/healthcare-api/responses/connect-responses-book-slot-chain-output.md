---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9793c781c0af62b9ceb7c80f94cbc12517124fc9455c04fa7568845b0b7cc0c2
title: Book Slot Chain Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-book-slot-chain-output.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-book-slot-chain-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a64ad62b08dd6d5abe142375a288fe776885aa77bd82f71acee385d50c4c9b8b
products:
  - Life Sciences
---

# Book Slot Chain Output

Output representation of the request to create service appointments.

## JSON example


```nolang
{
   "isSuccess":true,
   "serviceAppointmentIds":[
      "08pxx0000004C92AAE",
      "08pxx0000004C92AAE",
      "08pxx0000004C92AAE"
   ],
   "serviceAppointmentGroupId":"08pxx0000004C92AAE",
   "message":"",
   "code":200
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`code`|String|API response code.|Small, 60.0|60.0|
|`isSuccess`|Boolean|Indicates whether the request was successful (`true`) or not (`false`).|Small, 60.0|60.0|
|`message`|String|Error message when the request fails.|Small, 60.0|60.0|
|`serviceAppointmentGroupId`|String|ID of the service appointment group to which the created service appointments belong to.|Small, 60.0|60.0|
|`serviceAppointmentIds`|String[]|IDs of the created service appointments.|Big, 60.0|60.0|

