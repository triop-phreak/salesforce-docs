---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 27b0c95cfababc5012f1f50478a7177c0dbdf2913e64e4d13d71cc5acb871cdb
title: ConnectApi.DistinctFacetValue
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_distinct_facet_value.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_distinct_facet_value.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: c24e12e162151ea780b353da5aa0f3bd4ae74cbb67a2705a8e55b08e58482222
description: Distinct facet value.
---
# ConnectApi.DistinctFacetValue

Distinct facet value.

This class is a subclass of [ConnectApi.FacetValue](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_facet_value.htm "Facet value.").

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| displayMetadata | [ConnectApi.DistinctFacetValue​DisplayMetadata​Representation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_distinct_facet_value_display_metadata.htm "Display metadata representation for a distinct facet value.") | Map of metadata required for rendering the facet value. | 64.0 |
| displayName | String | Display name of the facet value. | 52.0 |
| nameOrId | String | Developer name of the attribute. | 52.0 |
| productCount | Long | Number of products in the search result that match the facet value. | 52.0 |

#### See Also

- [ConnectApi.DistinctValueSearchFacet](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_distinct_value_search_facet.htm "Facet with distinct values in product search results.")