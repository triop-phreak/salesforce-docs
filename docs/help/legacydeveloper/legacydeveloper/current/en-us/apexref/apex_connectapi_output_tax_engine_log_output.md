---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 76d5b6a603cb5540e9840bdff3ea3156ad3403f2660da22daaddfd0f3718dcdc
title: ConnectApi.TaxEngineLogResponse
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_tax_engine_log_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_tax_engine_log_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 98befd5c503dbc5f2619280f5259c57df5299cde1a8a077fa4fe0c1228160d0f
description: Shows the results of the tax calculation request to the tax engine.
---
# ConnectApi.TaxEngineLogResponse

Shows the results of the tax calculation request to the tax engine.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| createdDate | Datetime | The date that the gateway log was created. | 55.0 |
| id | String | ID of the tax engine log record. | 55.0 |
| resultCode | String | Result code sent from the external tax engine. Review the tax engine provider's documentation for more information about the code. | 55.0 |