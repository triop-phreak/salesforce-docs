---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 75878ea167098b66dee5fec13644b898bc0107f7d76bd027ed103260de32c82e
title: Date Issue Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/requests/connect-request-sustainability-date-issue-input.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/connect-request-sustainability-date-issue-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 847cb87258efdeb54b2c8c4426f6f27f6f34207ad8907c92edc9b10ff8bb8c38
products:
  - Net Zero
---

# Date Issue Input

Input representation of the request to get energy consumption records having date issues.

## JSON Example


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

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`filters`|[Filter Input](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/connect-request-filter-input.md)[]|List of filters to filter the records. Each filter item is a key-value pair that contains the name and its value.<br/>Possible name is:<br/><ul><li>`FuelType`</li></ul>|Required|55.0|
|`recordId`|String|ID of the Stationary Asset Carbon Footprint object for which the associated energy consumption records with date issues must be retrieved. <br/>Ensure that the Stationary Asset Carbon Footprint object has a valid start date and end date.|Required|55.0|
|`types`|String[]|Types of date issues. <br/>Possible values are:<br/><ul><li>`MISSING_DATES`</li><li>`OUT_OF_DATE_RANGE`</li><li>`OVERLAPPING_DATES`</li></ul>|Required|55.0|

