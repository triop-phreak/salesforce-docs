---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f54fde813966eb5895a2b73362e698b29a1c734674b681a951c90b4c0a33e690
title: Date Issues
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/resources/connect-resource-identify-date-issues.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/connect-resource-identify-date-issues.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 701d3b1d6afa2020a57e474d8ef25963933d5d5b881147193597422265bd2e0e
products:
  - Net Zero
---

# Date Issues

Identify and get energy consumption records with date issues associated with the Stationary Asset Carbon Footprint object.

## Resource


```nolang
/connect/sustainability/dgf/identify-date-issues
```

## Resource Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v68.0/connect/sustainability/dgf/identify-date-issues
```

## Available Version

55.0

## Requires Chatter

No

## HTTP Methods

POST

## Request Body for POST

### JSON Example


```nolang
{
   "recordId":"0ps1Q00002WsMwBQAV",
   "types":[
      "MISSING_DATES",
      "OUT_OF_DATE_RANGE",
      "OVERLAPPING_DATES"
   ],
   "filters":[
      {
         "item":"FuelType",
         "value":"Diesel"
      }
   ]
}
```

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`filters`|[Filter Input](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/requests/connect-request-filter-input.md)[]|List of filters to filter the records. Each filter item is a key-value pair that contains the name and its value.<br/>Possible name is:<br/><ul><li>`FuelType`</li></ul>|Required|55.0|
|`recordId`|String|ID of the Stationary Asset Carbon Footprint object for which the associated energy consumption records with date issues must be retrieved. <br/>Ensure that the Stationary Asset Carbon Footprint object has a valid start date and end date.|Required|55.0|
|`types`|String[]|Types of date issues. <br/>Possible values are:<br/><ul><li>`MISSING_DATES`</li><li>`OUT_OF_DATE_RANGE`</li><li>`OVERLAPPING_DATES`</li></ul>|Required|55.0|

## Response Body for POST

[Sustainability Date Issue Output](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/responses/connect-responses-sustainability-date-issue.md)

