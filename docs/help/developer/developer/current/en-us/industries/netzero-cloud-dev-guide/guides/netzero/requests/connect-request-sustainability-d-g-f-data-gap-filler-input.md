---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a228bb12ef25d9a48b1cca307665339f2edbbcbda954508dfca60b62050ee8ac
title: Data Gap Filler Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/requests/connect-request-sustainability-d-g-f-data-gap-filler-input.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/connect-request-sustainability-d-g-f-data-gap-filler-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6a725d4b58df509db40c2fbb6f47d09a847ec4850801c6930aaad015e546d410
products:
  - Net Zero
---

# Data Gap Filler Input

Input representation of the request to get missing energy consumption records.

## JSON Example


```nolang
{
   "recordId":"0pfRM0000004HZtYAM",
   "filters":[
      {
         "item":"FuelType",
         "value":"Diesel"
      }
   ],
   "methods":[
      "REGIONAL_BENCHMARK",
      "BUILDING_BENCHMARK",
      "MANUAL"
   ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`filters`|[Filter Input](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/connect-request-filter-input.md)[]|List of filters to filter the output records. Each filter item is a key-value pair that contains the name and its value.<br/>Possible name is:<br/><ul><li>`FuelType`</li></ul>|Optional|55.0|
|`methods`|String[]|List of the names of different methods to retrieve data gaps.<br/>Possible values are:<br/><ul><li>`BUILDING_BENCHMARK`</li><li>`DAILY_AVERAGE_CURRENT_YEAR`</li><li>`DAILY_AVERAGE_LAST_YEAR`</li><li>`MANUAL`</li><li>`REGIONAL_BENCHMARK`</li></ul>|Required|55.0|
|`recordId`|String|ID of the Stationary Asset Carbon Footprint object for which the associated energy consumption records with data gaps must be retrieved. <br/>Ensure that the Stationary Asset Carbon Footprint object has a valid start date and end date.|Required|55.0|

