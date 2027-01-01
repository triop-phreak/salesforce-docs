---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 7807b616e9e2e0513d6268c74e951e15eaf1198d031d5d477e54c7cddb338ce0
title: ConnectApi.OCICreateReservationSingleOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_o_c_i_create_reservation_single_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_o_c_i_create_reservation_single_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 44b85b795ee3caac476874a7f21fd37c852099f501a4745499ea77bcbffc12f2
description: Details of an inventory reservation for one product.
---
# ConnectApi.OCICreateReservationSingleOutputRepresentation

Details of an inventory reservation for one product.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| errorCode | String | The error code, if any. | 51.0 |
| locationGroupIdentifier | String | Identifier of the location group where the inventory is reserved. | 51.0 |
| locationIdentifier | String | Identifier of the location where the inventory is reserved. | 51.0 |
| quantity | Double | The reserved quantity of the product. | 51.0 |
| stockKeepingUnit | String | The SKU of the reserved product. | 51.0 |