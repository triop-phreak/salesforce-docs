---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: a57c48878e08bd44f81c72bb14a6feb0244d44ad7a1eb436cd350636d88bbe63
title: ConnectApi.PromotionCartDeliveryGroupMethod
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_cart_delivery_group_method_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cart_delivery_group_method_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: f4912a3d1d4235dcbedbee58f2f7968324346c96e4de3a806e728d97e2320a69
description: Cart delivery group method for a promotion.
---
# ConnectApi.PromotionCartDeliveryGroupMethod

Cart delivery group method for a promotion.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| cartDelivery​MethodAdjustments | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​PromotionCart​DeliveryMethod​Adjustment](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cart_delivery_method_adjustment_output.htm "Adjustment for a cart delivery method in a promotion.")\> | List of cart delivery method adjustments. | 60.0 |
| cartDelivery​MethodId | String | ID of the cart delivery method. | 60.0 |
| price | String | Price | 60.0 |
| shippingRateId | String | ID of the shipping rate. | 62.0 |
| totalAdjustment​BaseAmount | String | Total amount of the adjustment. | 60.0 |
| totalNetAmount | String | Final price of the cart item after all adjustments. | 60.0 |