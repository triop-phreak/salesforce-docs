---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3f7137c05796f501d92bbd5d50d21f809cb9031c0a93a097f18401c50b269870
title: Procedure Plan Generic
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/responses/connect-responses-procedure-plan-generic-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-procedure-plan-generic-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 61f6c2a0f2e6972b2d26657b696660ce4342c0ef7546c61a0473556a408ab115
products:
  - Revenue Cloud
---

# Procedure Plan Generic

Output representation of the details of the created procedure plan definition record.

## JSON Example

This example shows a sample response of the details of a procedure plan definition record, created by using the Procedure Plan Definitions (POST) API.


```nolang
  {
   "isSuccess":true,
   "recordId":"1FNDU00000000EX4AY"
  }
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`error`|[Procedure Plan Generic Error](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-procedure-plan-generic-error.md)[]|Details of the error encountered during the processing of the API request.|Small, 62.0|62.0|
|`isSuccess`|Boolean|Indicates whether the API request is successful (`true`) or not (`false`).|Small, 62.0|62.0|
|`recordId`|String|ID of the created procedure plan definition record.|Small, 62.0|62.0|

