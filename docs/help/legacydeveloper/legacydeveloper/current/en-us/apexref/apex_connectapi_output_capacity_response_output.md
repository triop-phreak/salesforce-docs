---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 86964e2fca661bfc0bf2ddab9a2bde1457ce9062b028e7e1d911031acad23c77
title: ConnectApi.CapacityResponseOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_capacity_response_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_capacity_response_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c302b27658cdd492e0e46242be0ca9f85873805dabbfe062da477ff02ea9fc6
description: Response to a request related to a location’s fulfillment capacity.
---
# ConnectApi.CapacityResponseOutputRepresentation

Response to a request related to a location’s fulfillment capacity.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| actionRequestId | String | Unique string that identifies the original capacity request. | 55.0 |
| error | [ConnectApi.​ErrorResponse](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_error_response.htm "Base error response.") | Error returned by the request, if any. | 55.0 |
| success | Boolean | Indicates whether the request was successful. | 55.0 |