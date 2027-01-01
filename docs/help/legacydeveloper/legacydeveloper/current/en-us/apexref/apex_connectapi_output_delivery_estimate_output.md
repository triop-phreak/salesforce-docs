---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: a37e6d907f2147796f572e743b56a7e8ea7affcdbffa10ca83eebdd229bdb5e8
title: ConnectApi.DeliveryEstimateOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_delivery_estimate_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_delivery_estimate_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: a09df1f520ff97bdf5471fa0c23a573e06f08da13b0691c17f418bc2393b81e0
description: Delivery estimation information for products.
---
# ConnectApi.DeliveryEstimateOutputRepresentation

Delivery estimation information for products.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| error | [ConnectApi.DeliveryEstimationErrorOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_delivery_estimation_error_output.htm "Delivery estimation error.") | Any error that was returned, including the error code and error message. | 63.0 |
| location | String | Location external reference. | 63.0 |
| productDeliverEstimations | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")[ConnectApi.ProductDeliverEstimationOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_deliver_estimation_output.htm "Delivery estimation information for each product.") | List of product delivery estimations. | 63.0 |
| shippingCarrierMethodExternalReference | String | Shipping carrier method external reference. | 63.0 |