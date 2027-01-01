---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 93f39709d43a54f1b8bc377aa71aeff1fac10e6853636bf92766b7c46669f689
title: ConnectApi.EstimateDeliveryDateOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_estimate_delivery_date_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_estimate_delivery_date_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5cd64325281730d3c6e79d9056c8456aa94195d2c087beec093c487fad42beec
description: Estimated delivery dates.
---
# ConnectApi.EstimateDeliveryDateOutputRepresentation

Estimated delivery dates.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| deliveryEstimates | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")[ConnectApi.DeliveryEstimateOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_delivery_estimate_output.htm "Delivery estimation information for products.") | List of delivery estimations. | 63.0 |
| estimatedDeliveryReference | String | Unique code, reference, or identifier for the estimated delivery used by external systems. | 63.0 |