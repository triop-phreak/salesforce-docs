---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: c76d9d933e016e67bd16a08adb5bac43910c6f879294a350df6f4ecf0ab32e39
title: ConnectApi.CapacityRequestInputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_capacity_request.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_capacity_request.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9efe00f7ac01b3b0d02fe43a76748fbad11551f6f5c5f06b8b392eb782c3ae59
description: Request related to a location’s fulfillment order capacity.
---
# ConnectApi.CapacityRequestInputRepresentation

Request related to a location’s fulfillment order capacity.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| actionRequestId | String | Unique string that identifies the request. Can be a UUID. Use the action request IDs in response data to identify which requests succeeded or failed. | Required | 55.0 |
| locationId | String | ID of the location associated with the request. | Required | 55.0 |