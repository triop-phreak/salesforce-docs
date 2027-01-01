---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: bd839ca40e626e9ffe9098d99b00c8e803d233df0bc5dbcca6e0a54309dfe83f
title: ConnectApi.GatewayLogResponse
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_gateway_log_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_gateway_log_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 57e9262015ff5e075424fe21515fe13f62f0daf87dcc05e07399682722510308
description: Gateway log output.
---
# ConnectApi.GatewayLogResponse

Gateway log output.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| createdDate | Datetime | Date when the gateway log was created. | 50.0 |
| gatewayResultCode | String | Result codes that show the status of a transaction as it is passed to the financial institution and then returned to the client. | 50.0 |
| id | String | ID of the gateway log record. | 50.0 |
| interactionStatus | String | Gateway interaction status. It can be SUCCESS, FAILED, or TIMEOUT. | 50.0 |