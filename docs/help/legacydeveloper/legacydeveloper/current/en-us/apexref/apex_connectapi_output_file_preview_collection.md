---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 3cf575ff95d009244483063c005dde5cf74a2a6c490da0ebfe955ef2c014350f
title: ConnectApi.FilePreviewCollection
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_file_preview_collection.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_file_preview_collection.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: be0fecd7d914536eb997a3dad9c3e1061c8777a1e424e819ec48edbed4db72a7
description: A collection of file previews.
---
# ConnectApi.FilePreviewCollection

A collection of file previews.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| fileId | String | ID of the file. | 39.0 |
| previews | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​FilePreview](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_file_preview.htm#apex_connectapi_output_file_preview "A file preview.")\> | Previews supported for the file. | 39.0 |
| url | String | URL to the current page of file previews. | 39.0 |
| versionNumber | String | Version number of the file. | 40.0 |

#### See Also

- [ConnectApi.InlineImageSegment](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_inline_image_message_segment.htm "An inline image in the feed body.")