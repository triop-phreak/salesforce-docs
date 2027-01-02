---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5b0fa49b7b422c6b1a315cfc050754f51f5d42ff083befef49cf59ecbeb565a9
title: Generate Visits from Trip List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/responses/connect_responses_generate_visits_from_trip_list_output.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_generate_visits_from_trip_list_output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ed483e655992d23ad997ffc86d938ae1b0d8fa90882c2ebbcd1f7dd722ae01c6
products:
  - Consumer Goods
---
# Generate Visits from Trip List

Output representation of the visits generated from a trip list.

## JSON Example

```
{
  "visitsCreated": 5,
  "visitIds": [
    "a0Vxx0000000001AAA",
    "a0Vxx0000000002AAA"
  ],
  "tripListId": "a0Jxx0000000001AAA",
  "tripListName": "West Region Weekly Trip",
  "responsibleUserId": "005xx0000000001AAA",
  "responseStatus": "SUCCESS"
}
```

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`visitsCreated`|Integer|Number of visits created.|68.0|
|`visitIds`|String[]|IDs of the created visits.|68.0|
|`tripListId`|String|ID of the trip list used for generation.|68.0|
|`tripListName`|String|Name of the trip list used for generation.|68.0|
|`responsibleUserId`|String|User ID for whom visits were created.|68.0|
|`responseStatus`|[Response Status](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_response_status.md)|Indicates whether the API call succeeded or failed, along with a response code and message.|68.0|
