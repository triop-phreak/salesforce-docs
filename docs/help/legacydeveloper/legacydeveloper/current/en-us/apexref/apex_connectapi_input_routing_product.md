---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: af32c59f48e12781dd6d59bc1406396923ebce023802c836ff6a2d94740a06c2
title: ConnectApi.RoutingProductInputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_routing_product.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_routing_product.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: b3d379036c9e88399f77d3c03a1a03ff35d41d603bf19e7a1c52b42ddd5348d1
description: A product to route, including its SKU and requested quantity.
---
# ConnectApi.RoutingProductInputRepresentation

A product to route, including its SKU and requested quantity.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| quantity | Double | The quantity of the requested product. Enter a value greater than 0. | Required | 67.0 |
| stockKeepingUnit | String | The product's stock keeping unit (SKU). | Required | 67.0 |