---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 6d05e8b4e818d9d47710a657f38b0e55afc0fc1bae43d3e0c5ac958d2633e2f2
title: ConnectApi.CreateWebStoreMetaConfiguration
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_create_web_store_meta_config_result.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_create_web_store_meta_config_result.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: c70512a6e429251b13ecf3cab7c6f6f0a9ca2c7f9fd2787671b3ff24e8a2b456
description: Response for a Webstore Meta Config creation request.
---
# ConnectApi.CreateWebStoreMetaConfiguration

Response for a Webstore Meta Config creation request.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| status | [ConnectApi.SocialStatusRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_status_response.htm "Status response for Webstore Meta Config entity creation.") | Specifies whether the Webstore Meta Config entity was successfully created (true) or not (false). | 64.0 |
| webStoreMetaConfig | [ConnectApi.WebStoreMetaConfig](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_web_store_meta_config.htm "Details of a webstore Meta configuration.") | Details of a webstore Meta configuration. | 64.0 |