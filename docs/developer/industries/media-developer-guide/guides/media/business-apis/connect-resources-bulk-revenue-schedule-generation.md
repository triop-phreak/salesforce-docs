---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 31180e0511a5ad6d0ea153f0de5e78c7e08a2916675a4fe37efd016cb89f9ad8
title: Bulk Revenue Schedule Generation (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/business-apis/connect-resources-bulk-revenue-schedule-generation.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/connect-resources-bulk-revenue-schedule-generation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 51dad5d9f62a2df16b46526ba65a42ece56ec3fb9bc0273ef6fddb24cbda022c
products:
  - Media
---

# Bulk Revenue Schedule Generation (POST)

Create revenue schedules for a collection of opportunity line items.

## Resource


```nolang
connect/media/asm/actions/generate-revenue-schedules
```

## Resource Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/65.0/connect/media/asm/actions/generate-revenue-schedules
```

Where `YOUR_INSTANCE` is a variable.

## Available Version

65.0

## HTTP Methods

POST

## Request Body for POST

### JSON Example


```nolang
{
    "endDate":"", //format dd-mm-yyyy
    "opportunityLineItemIds":[],
    "oppId": "53534534",
    "calendarType": "broadcast",
    "period":"monthly",
    "revenueDistributionType": "prorated"
}
```

### Properties

Input Representation: RevenueScheduleGenerationBulkInput

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|endDate|String|The end date of the opportunity line items for which revenue schedules must be generated.|Optional|65.0|
|opportunityId|String|The ID of the opportunity that consists of the line items for which revenue schedules must be generated.|Optional|65.0|
|opportunityLineItemList|List\<String>|The IDs of the opportunity line items for which revenue schedules must be generated.|Optional|65.0|
|calendarType|Enum|Specifies the type of calendar based on which revenue schedules are generated for the opportunity line items. Possible values are Broadcast and Gregorian.|Required|65.0|
|revenueSchedulePeriodType|Enum|Specifies the type of period for which revenue schedules must be generated.|Required|65.0|
|revenueDistributionType|Enum|Specifies the method in which the opportunity line item revenue is distributed across the schedules that must be generated.|Required|65.0|

## Response Body for POST

### JSON Example


```nolang
{
"status": "SUCCESS",
"message": "Sent request for async schedule generation successfully",
"jobId":"Id"
}
```

In error scenario (when end date is missing for one or more Opportunity Products):


```nolang
{
   "status":"FAILED",
   "error": "Bad Request",
   "message": "End date must be populated for all Opp Products"
}
```

### Properties

Output Representation: RevenueScheduleGenerationBulk

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|status|String|The status of the asynchronous job that was executed to generate opportunity line item revenue schedules.|Required|65|
|message|String|The message that indicates the status of the revenue schedule generation request.|Optional|65|
|error|String|The details of the error due to which the asynchronous job that generates revenue schedules wasn't executed.|Optional|65|
|jobUrl|String|The URL of the asynchronous job that was executed to generate opportunity line item revenue schedules.|Required|65|

### Async Output Details

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|status|String|The status of the asynchronous job that was executed to generate opportunity line item revenue schedules.|Required|65.0|
|message|String|The message that indicates the status of the revenue schedule generation request.|Optional|65.0|
|error|String|The details of the error due to which the asynchronous job that generates revenue schedules wasn't executed.|Optional|65.0|

