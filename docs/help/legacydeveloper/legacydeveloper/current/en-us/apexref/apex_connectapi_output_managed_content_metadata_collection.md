---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 1f13404ca38107276884c6fb6627f97cbbe59d1c1ff7cb6a7912845195537f5d
title: ConnectApi.ManagedContentMetadataCollection
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_managed_content_metadata_collection.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_metadata_collection.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e76acf9d649799dee1602f634c36e2c8e3e5569fcdb025e2b7a9ec4fedf49b0
description: The results of exposing managed content as metadata.
---
# ConnectApi.ManagedContentMetadataCollection

The results of exposing managed content as metadata.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| results | List<[ConnectApi.ManagedContentMetadata](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_metadata.htm "Single managed content item that was exposed as metadata.")\> | List of exposed items, with one entry per unique identifier in request order. | 68.0 |

#### See Also

- [exposeContentsAsMetadata(input)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ManagedContent_static_methods.htm#apex_ConnectAPI_ManagedContent_exposeContentsAsMetadata_1 "Expose managed content as metadata so it can be accessed through Metadata API.")