---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0770f7ca90691d891aad9a97c94485c8b29a0a2c663eb69bd3ac0eb9f9815c55
title: Sustainability Data Gap Filler Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/responses/connect-responses-sustainability-d-g-f-data-gap-filler.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/connect-responses-sustainability-d-g-f-data-gap-filler.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b9230bca572cd7f10a80ddc979407f8e716be66e44a55fb782111e7bcdaee7fb
products:
  - Net Zero
---

# Sustainability Data Gap Filler Output

Output representation of the data gap filler request.

## JSON Example


```nolang
{
   "code":0,
   "gaps":[
      {
         "fillValues":{
            "MANUAL":{
               "FuelConsumptionUnit":"kWh",
               "FuelType":"Diesel",
               "Name":"SAES - Jan 1, 2023 - Jul 25, 2023 - Diesel",
               "FuelConsumption":0,
               "EndDate":"2023-07-25",
               "StartDate":"2023-01-01"
            }
         }
      },
      {
         "fillValues":{
            "MANUAL":{
               "FuelConsumptionUnit":"kWh",
               "FuelType":"Diesel",
               "Name":"SAES - Aug 1, 2023 - Dec 31, 2023 - Diesel",
               "FuelConsumption":0,
               "EndDate":"2023-12-31",
               "StartDate":"2023-08-01"
            }
         }
      }
   ],
   "message":"The data gaps were identified."
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`code`|Integer|Response code.|Small, 55.0|55.0|
|`gaps`|[Sustainability Data Gap Record](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/connect-responses-sustainability-data-gap-record.md)[]|List of data gap records. Each item in the list corresponds to the gap between the start and end date.|Small, 55.0|55.0|
|`message`|String|Response message indicating whether the API request is successful or not.|Small, 55.0|55.0|

