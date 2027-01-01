---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 3e5d7213fd89bb8f5762bbaa2d7dc5d81ca46eb6a49e537e5d1ef03e596b11b2
title: ConnectApi.ProductSearchFacetOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_product_search_facet_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_search_facet_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a88a17f142045c6f9374009cebe706b916a7283c700edd62f70438305e8798f
description: Product search facet value.
---
# ConnectApi.ProductSearchFacetOutputRepresentation

Product search facet value.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| attributeType | String | Attribute type of the facet value. | 59.0 |
| displayName | String | Display name of the facet value. | 59.0 |
| displayRank | Integer | Display rank of the facet value. | 59.0 |
| displayType | String | Display type of the facet value. | 59.0 |
| facetType | String | Type of the facet. | 59.0 |
| nameOrId | String | Name or ID of the facet. | 59.0 |
| values | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<ConnectApi.ProductSearchFacetValueOutputRepresentation\> | A list of facet values for the search. | 59.0 |