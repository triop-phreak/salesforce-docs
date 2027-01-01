---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 6af39649986ee136105aaca76aa17ce62a3d6d45ad55b0e74c9adaaec3ad04c6
title: ConnectApi.CdpAssetReferenceInput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_cdp_asset_reference.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_cdp_asset_reference.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 026b2b038d390de3899cb3fba0b2d45fa704c95c813535eb1aef0936dfcf0bd5
description: Refernce to the model asset to use for the prediction request.
---
# ConnectApi.CdpAssetReferenceInput

Refernce to the model asset to use for the prediction request.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| id | String | ID of the asset. | One of id or name is required. | 58.0 |
| name | String | Name of the asset. | One of id or name is required. | 58.0 |
| namespace | String | Namespace of the asset. The default namespace is used by default. | Optional | 58.0 |