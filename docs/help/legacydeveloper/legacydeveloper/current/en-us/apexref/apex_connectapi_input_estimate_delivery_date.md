---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 532c77d9890a9aa0801c293d841a1709d948091e4cdec3b0bbda16b2e32f3a4b
title: ConnectApi.EstimateDeliveryDateInputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_estimate_delivery_date.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_estimate_delivery_date.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: fd20917e53effd7a398f22bc83fb32ae248fed93adfb3de60d0cc609832f6fa2
description: Delivery date estimation information.
---
# ConnectApi.EstimateDeliveryDateInputRepresentation

Delivery date estimation information.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| deliveryAddress | [ConnectApi.DeliveryAddressInputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_delivery_address.htm "Delivery address.") | Delivery address. | Optional | 63.0 |
| locations | String | List of location external references. | Optional | 63.0 |
| products | [ConnectApi.DeliveryEstimationProductInputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_delivery_estimation_product.htm "Delivery estimation product information.") | List of products included in delivery estimation. | Required | 63.0 |
| shippingCarrier | [ConnectApi.ShippingCarrierInputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_shipping_carrier.htm "Shipping carrier.") | Shipping carrier used to deliver the order. | Required | 63.0 |