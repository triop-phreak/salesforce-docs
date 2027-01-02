---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e95d068254d57aae7314c70535d8ee13971d120d32f811a607dc77e15212bae2
title: Trip List Creation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/responses/connect_responses_trip_list_creation_output.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_trip_list_creation_output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1dfe6aea43ec4595389bfb921e19904348b184a5b27f78113adde2f8343a64a3
products:
  - Consumer Goods
---
# Trip List Creation

Output representation of the created trip list.

## JSON Example

```
{
  "id": "a0Jxx0000000001AAA",
  "name": "West Region Weekly Trip",
  "success": true,
  "message": "Created",
  "responseStatus": "SUCCESS"
}
```

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`id`|String|ID of the created trip list.|68.0|
|`name`|String|Name of the created trip list.|68.0|
|`success`|Boolean|Whether the creation was successful.|68.0|
|`message`|String|Success or error message.|68.0|
|`responseStatus`|[Response Status](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_response_status.md)|Indicates whether the API call succeeded or failed, along with a response code and message.|68.0|
