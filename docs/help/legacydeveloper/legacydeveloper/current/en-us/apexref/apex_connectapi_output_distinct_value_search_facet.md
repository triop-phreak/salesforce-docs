---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: d70ace490eb179d473289708b0280f09c6d1e99b0453922ca391ea44581c0528
title: ConnectApi.DistinctValueSearchFacet
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_distinct_value_search_facet.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_distinct_value_search_facet.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8e32a99ee1dcfb8e9abaa54742a383736096ad6760b79a5a74f5ec6648b0d84a
description: Facet with distinct values in product search results.
---
# ConnectApi.DistinctValueSearchFacet

Facet with distinct values in product search results.

This class is a subclass of [ConnectApi.SearchFacet](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_search_facet.htm "Search facet.").

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| values | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​DistinctFacetValue](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_distinct_facet_value.htm "Distinct facet value.")\> | Values of the facet found in the search result. Sorted by display name in alphabetical order. | 52.0 |