---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 07846e662fb8f31039cfae8c644964f29641951034839ccfccb784973a7300f6
title: ConnectApi.ManagedContentMetadataCollectionInput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_managed_content_metadata_collection.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_managed_content_metadata_collection.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 909d6c5f6cd95845d581072969febc4c0703811b3ff2826dde5c75995a108aef
description: Input for exposing managed content as metadata.
---
# ConnectApi.ManagedContentMetadataCollectionInput

Input for exposing managed content as metadata.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| contentKeyOrIds | List<String> | Up to 100 content keys or IDs of the managed content to expose. Duplicates are removed server-side so that they don’t count against the maximum. | Required | 68.0 |

#### See Also

- [exposeContentsAsMetadata(input)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ManagedContent_static_methods.htm#apex_ConnectAPI_ManagedContent_exposeContentsAsMetadata_1 "Expose managed content as metadata so it can be accessed through Metadata API.")