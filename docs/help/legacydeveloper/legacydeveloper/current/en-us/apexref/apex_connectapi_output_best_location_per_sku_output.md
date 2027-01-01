---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: a34aa4262efe6401006460e09c5790913ccc63314fae1a6ce87e037a41a8c683
title: ConnectApi.BestLocationPerSKUOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_best_location_per_sku_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_best_location_per_sku_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 277bf011cc99fe9f43b4acfe787ac0ca637245ff6f6ed8e3df31c54014959cae
description: A recommended fulfillment location for a specific SKU, including available quantity and score.
---
# ConnectApi.BestLocationPerSKUOutputRepresentation

A recommended fulfillment location for a specific SKU, including available quantity and score.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| errors | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.ErrorResponse](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_error_response.htm "Base error response.")\> | Any errors that were returned. | 67.0 |
| locationId | String | The location's ID. | 67.0 |
| quantityAvailable​ToOrder | Integer | The quantity available to order at this location. | 67.0 |
| success | Boolean | Indicates whether the request succeeded. | 67.0 |
| unitScore | Double | The score for this SKU at this location. | 67.0 |