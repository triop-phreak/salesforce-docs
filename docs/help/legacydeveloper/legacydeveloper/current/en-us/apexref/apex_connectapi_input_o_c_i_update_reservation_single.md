---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 3c9d09ab3072ae1227a6f1e15c40a36bd7d04830c0e86b1b042bfca746df51d5
title: ConnectApi.OCIUpdateReservationSingleInputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_o_c_i_update_reservation_single.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_o_c_i_update_reservation_single.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 781f42f432188be29e1b076aea93b0e6c6d518c330443334f55587556423d216
description: Data to update one Omnichannel Inventory reservation item.
---
# ConnectApi.OCIUpdateReservationSingleInputRepresentation

Data to update one Omnichannel Inventory reservation item.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| locationGroupIdentifier | String | Identifier of the location group where the inventory is reserved. | Either locationGroupIdentifier or locationIdentifier are required, but not both | 61.0 |
| locationIdentifier | String | Identifier of the location where the inventory is reserved. | Either locationGroupIdentifier or locationIdentifier are required, but not both | 61.0 |
| quantity | Double | The quantity of the product to update. | Required | 61.0 |
| stockKeepingUnit | String | The SKU of the product to update. | Required | 61.0 |