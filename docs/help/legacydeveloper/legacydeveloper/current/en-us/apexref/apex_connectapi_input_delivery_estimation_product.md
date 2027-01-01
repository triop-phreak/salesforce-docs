---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 66cc4cdffadc764a2c2978b7c5ea305b7bd5819ffd83285241a4d0bbdb76ffdb
title: ConnectApi.DeliveryEstimationProductInputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_delivery_estimation_product.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_delivery_estimation_product.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7a478718ecf5fb6abd98293c8afd3cb400a84ee3790f31cd54a61505a02edcee
description: Delivery estimation product information.
---
# ConnectApi.DeliveryEstimationProductInputRepresentation

Delivery estimation product information.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| name | String | Product name. | Optional | 63.0 |
| productId | String | ID of the product. | Optional | 63.0 |
| quantity | Double | Product quantity. | Required | 63.0 |
| stockKeepingUnit | String | Product's stock keeping unit (SKU). | Required | 63.0 |