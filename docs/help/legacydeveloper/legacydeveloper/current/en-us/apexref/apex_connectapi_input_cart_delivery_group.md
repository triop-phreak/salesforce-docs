---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: da710f0e0f05b3d7a06c1d59c4934fa494f3ef192c9cf319ba209b01ee372dc5
title: ConnectApi.PromotionCartDeliveryGroupInput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_cart_delivery_group.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_cart_delivery_group.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: cdc3c64df922a96b39f51c11ae8dbf8660e995b76ae0b2b492ccd4472f1db6e9
description: Cart delivery group input.
---
# ConnectApi.PromotionCartDeliveryGroupInput

Cart delivery group input.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| cartDelivery​GroupId | String | ID of the cart delivery group. | Required | 57.0 |
| cartDelivery​GroupMethods | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​PromotionCart​DeliveryGroupInput](# "Cart delivery group input.")\> | List of cart delivery group methods. | Optional | 60.0 |
| deliveryMethodId | String | ID of the order delivery method. | Optional | 57.0—59.0 |