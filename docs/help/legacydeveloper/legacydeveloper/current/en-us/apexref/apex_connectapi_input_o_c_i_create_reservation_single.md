---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 22d4991b2fbbe4d60e1823315c1f432211ca0a9fbd7d98d7c0282fac29440de6
title: ConnectApi.OCICreateReservationSingleInputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_o_c_i_create_reservation_single.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_o_c_i_create_reservation_single.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: fb552b8692ce4a7f55aeadf6e623aa669dfce2a22671152a5387d78320cc638a
description: A quantity of a product and an Omnichannel Inventory location or location group at which to reserve it.
---
# ConnectApi.OCICreateReservationSingleInputRepresentation

A quantity of a product and an Omnichannel Inventory location or location group at which to reserve it.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| locationGroupIdentifier | String | Identifier of the location group at which to reserve inventory. | Either locationGroupIdentifier or locationIdentifier is required, but not both | 51.0 |
| locationIdentifier | String | Identifier of the location at which to reserve inventory. | Either locationGroupIdentifier or locationIdentifier is required, but not both | 51.0 |
| quantity | Double | The quantity of the product to reserve. | Required | 51.0 |
| stockKeepingUnit | String | The SKU of the product to reserve. | Required | 51.0 |