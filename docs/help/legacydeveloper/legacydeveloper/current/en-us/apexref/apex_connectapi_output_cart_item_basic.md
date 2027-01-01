---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 0a27f0ae00706c3328e9cc727345f2277e9f5ecffab198aea162032a5ea906cf
title: ConnectApi.CartItemBasic
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_cart_item_basic.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cart_item_basic.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 991060693a40f7fbee994971ae1769e4d2b80cc096e8c6cfed27df92eef3d973
description: Represents limited details about a cart item.
---
# ConnectApi.CartItemBasic

Represents limited details about a cart item.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| cartItemId | String | ID of the cart item. | 60.0 |
| name | String | Name of the cart item. | 60.0 |
| productId | String | ID of the product associated with the cart item. | 60.0 |
| quantity | String | Quantity of the cart item. | 60.0 |
| type | [ConnectApi.​CartItemType](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#cartItemTypeEnum) | Type of item in a cart. Value is Product. | 60.0 |