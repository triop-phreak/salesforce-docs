---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a90d9c63c24a51436bec800c7e312d1adc581d8a645f8184796e746ebbd200a7
title: Compute Data Gap Fillers
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/resources/connect-resource-compute-datagap-fillers.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/connect-resource-compute-datagap-fillers.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c1bbb02a4ba97655cc9391dc0dedf2b0a3790143b75129cb40b5a7c4be54ba42
products:
  - Net Zero
---

# Compute Data Gap Fillers

Identify and get energy consumption records associated with the Stationary Asset Carbon Footprint object that are missing for a given period. You can fill any energy use data gaps for a stationary asset categorized as a commercial building.

## Resource


```nolang
/connect/sustainability/dgf/compute-datagap-fillers
```

## Resource Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v68.0/connect/sustainability/dgf/compute-datagap-fillers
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

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`filters`|[Filter Input](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/requests/connect-request-filter-input.md)[]|List of filters to filter the output records. Each filter item is a key-value pair that contains the name and its value.<br/>Possible name is:<br/><ul><li>`FuelType`</li></ul>|Optional|55.0|
|`methods`|String[]|List of the names of different methods to retrieve data gaps.<br/>Possible values are:<br/><ul><li>`BUILDING_BENCHMARK`</li><li>`DAILY_AVERAGE_CURRENT_YEAR`</li><li>`DAILY_AVERAGE_LAST_YEAR`</li><li>`MANUAL`</li><li>`REGIONAL_BENCHMARK`</li></ul>|Required|55.0|
|`recordId`|String|ID of the Stationary Asset Carbon Footprint object for which the associated energy consumption records with data gaps must be retrieved. <br/>Ensure that the Stationary Asset Carbon Footprint object has a valid start date and end date.|Required|55.0|

## Response Body for POST

[Sustainability Data Gap Filler Output](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/responses/connect-responses-sustainability-d-g-f-data-gap-filler.md)

