---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 4a4cfc7d32953aca7e2c9a8f4e964aba1f188efc64a68b734b62aea13dcb4ac3
title: ConnectApi.AuditParamsRequest
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_audit_params.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_audit_params.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e3f20ccc24f323fe45eff53923a6491e81016f181da511a08ba611aec7ff21d
description: Audit Parameters input.
---
# ConnectApi.AuditParamsRequest

Audit Parameters input.

This class is abstract.

Superclass of [ConnectApi.BaseRequest](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_gateway_callable_base.htm "Base parameters for making a request to the payment gateway.").

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| email | String | Email of the client that made the request. | Optional | 50.0 |
| ipAddress | String | IP address of the client that made the request. | Optional | 50.0 |
| macAddress | String | Mac address of the client that made the request. | Optional | 50.0 |
| phone | String | Phone number of the client that made the request. | Optional | 50.0 |