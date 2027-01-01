---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 672a9187dcb14b5b05ef0be2e2220cd5a2fedf08bf4630d7f08131d50a2d82f5
title: ConnectApi.PriceAdjustmentSchedule
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_price_adjustment_schedule.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_price_adjustment_schedule.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: e40a4512bacd9bc62fb09f91982bf682a679028773e8d4bb4d875d6954e0c39e
description: Price adjustment schedule.
---
# ConnectApi.PriceAdjustmentSchedule

Price adjustment schedule.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| adjustmentMethod |  | Reserved for future use. | 59.0 |
| id | String | ID of the price adjustment schedule. | 49.0 |
| priceAdjustment​Tiers | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​PriceAdjustment​Tier](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_price_adjustment_tier.htm "Price adjustment tier.")\> | List of price adjustment tiers. | 49.0 |
| scheduleType |  | Reserved for future use. | 59.0 |

#### See Also

- [ConnectApi.ProductPrice](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_price.htm "Pricing information for a product.")