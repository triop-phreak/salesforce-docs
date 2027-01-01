---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: f122ab13b4816ae70214920f4cea328d5fcebf41c8cc8fcdb0d2e08e99aff9ef
title: ConnectApi.OCIUpdateReservationSingleOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_o_c_i_update_reservation_single_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_o_c_i_update_reservation_single_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7f7bc2d5499039d9ee7ffcf3a8dbd577a89d8fedb903d9d64f226bd4fd2e558f
description: Details of an updated reservation for one product.
---
# ConnectApi.OCIUpdateReservationSingleOutputRepresentation

Details of an updated reservation for one product.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| adjustment | Double | The total reservation adjustment. | 61.0 |
| errorCode | String | The error code, if any. | 61.0 |
| locationGroupIdentifier | String | Identifier of the location group where the inventory is reserved. | 61.0 |
| locationIdentifier | String | Identifier of the location where the inventory is reserved. | 61.0 |
| quantity | Double | The total reservation quantity of the product. | 61.0 |
| stockKeepingUnit | String | The SKU of the updated product. | 61.0 |