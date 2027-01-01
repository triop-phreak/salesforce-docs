---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: cbc23de52dc67db87c5bde5ed50aa9f5f52ba0cfc4f52e513461b0eefc4190ee
title: ConnectApi.RequestHeader
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_request_header.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_request_header.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3fb0a3b8b661f3c8387f79e5e1b89b09f2c6d65416a5bbd7b9ff70be7991020b
description: An HTTP request header name and value pair.
---
# ConnectApi.RequestHeader

An HTTP request header name and value pair.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| name | String | The name of the request header. | 33.0 |
| value | String | The value of the request header. | 33.0 |

#### See Also

- [ConnectApi.ActionLinkDefinition](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_action_link_definition.htm "The definition of an action link. Action link definition can be sensitive to a third party (for example, OAuth bearer token headers). For this reason, only calls made from the Apex namespace that created the action link definition can read, modify, or delete the definition. In addition, the user making the call must have created the definition or have View All Data permission.")