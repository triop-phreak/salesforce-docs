---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 460cb32d546ffa53563b1953db261c5ba7c05cb44629ff84933ea9503a33c970
title: ConnectApi.CartItemBasicResult
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_cart_item_basic_result.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cart_item_basic_result.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 141045f0578c60dca27b902c090ae251ea803728e08196d54aab886d5bf497b4
description: Represents the result of a cart request.
---
# ConnectApi.CartItemBasicResult

Represents the result of a cart request.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| cartItem | [ConnectApi.CartItemBasic](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cart_item_basic.htm "Represents limited details about a cart item.") | Item in a cart. | 60.0 |
| message | String | Error message when the request is not successful. | 60.0 |
| status | String | Status of the request. | 60.0 |