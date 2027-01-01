---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: bd12d69f5a576b47eb6f8750bd426322ec937a3d7e253ed0b08904cf9fe2439b
title: ConnectApi.ManagedContentVariantUpdateInput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_managed_content_variant_update.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_managed_content_variant_update.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: cf6cfce9ee8830ec722b08f330ecf435b36fc4d8584f4713aa4ae08567c5f323
description: Input representation for replacing a managed content variant.
---
# ConnectApi.ManagedContentVariantUpdateInput

Input representation for replacing a managed content variant.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| apiName | String | API name of the managed content variant. | Optional | 63.0 |
| contentBody | [ConnectApi.​ManagedContent​BodyInput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_managed_content_body_input_re.htm "Input representation for the body of a piece of managed content.") | Body of the managed content variant. | Optional | 60.0 |
| title | String | Title of the managed content variant. | Optional | 60.0 |
| urlName | String | URL name of the managed content variant within the org. | Optional | 60.0 |