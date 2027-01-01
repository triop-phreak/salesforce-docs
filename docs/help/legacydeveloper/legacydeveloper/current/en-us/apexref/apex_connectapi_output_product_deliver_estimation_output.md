---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: edeec70d0963ee4fb97aac699f942e1b3d4fcbde625f904da71bb9045cf92c73
title: ConnectApi.ProductDeliverEstimationOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_product_deliver_estimation_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_deliver_estimation_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 39186f9fe8fa77690bda0cd26face05141eeae7d0d9ad97675d47d9598fdca14
description: Delivery estimation information for each product.
---
# ConnectApi.ProductDeliverEstimationOutputRepresentation

Delivery estimation information for each product.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| estimatedDeliveryDate | [ConnectApi.EstimateDeliveryDateOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_estimate_delivery_date_output.htm "Estimated delivery dates.") | Estimated delivery date. | 63.0 |
| estimatedShipDate | Datetime | Estimated shipping date. | 63.0 |
| quantity | Double | Product quantity. | 63.0 |
| routingCalculationType | String | Routing calculation type. | 63.0 |
| stockKeepingUnit | String | Product stock keeping unit (SKU). | 63.0 |