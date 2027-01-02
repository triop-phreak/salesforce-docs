---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5d860d258e2a8c0dea09ae0db257908c38ca4778e577beb90ca78b389dfe5584
title: Trip List Collection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/responses/connect_responses_trip_list_collection_output.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_trip_list_collection_output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 903d2c8f8a73d3fd54caf7b7b3cadbabeda067d5a09c1b7eced55455b3b882e4
products:
  - Consumer Goods
---
# Trip List Collection

Output representation of the available trip lists for retail visit planning.

## JSON Example

```
{
  "tripLists": [
    {
      "id": "a0Jxx0000000001AAA",
      "name": "West Region Weekly Trip",
      "description": "Weekly trip for West region",
      "type": "Weekly",
      "responsible": "005xx0000000001AAA",
      "validFrom": "2026-08-01",
      "validThru": "2026-12-31",
      "internalOrgUnit": "0gJxx00000000srEAA"
    }
  ],
  "responseStatus": "SUCCESS"
}
```

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`tripLists`|[Trip List](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_trip_list.md)[]|List of available trip lists.|68.0|
|`responseStatus`|[Response Status](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_response_status.md)|Indicates whether the API call succeeded or failed, along with a response code and message.|68.0|
