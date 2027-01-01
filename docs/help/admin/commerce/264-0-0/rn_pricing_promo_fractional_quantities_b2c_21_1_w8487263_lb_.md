---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bcc61deb0aa7b8e13236d52948126349825264b9ca5f596064aabac3eec95182
title: Pricing and Promotions Work Properly with Fractional Quantities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_pricing_promo_fractional_quantities_b2c_21_1_w8487263_lb_.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_pricing_promo_fractional_quantities_b2c_21_1_w8487263_lb_.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 535e71805283045421c3ec6233863817eac4eff624bac0432564da9b5dfff1e7
description: Prices and promotions qualify and apply fractional quantities of an item added to the cart. For example, adding 0.5 kg of a product to a cart, or 0.75 lbs.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Pricing and Promotions Work Properly with Fractional Quantities

Prices and promotions qualify and apply fractional quantities of an item added to the cart. For example, adding 0.5 kg of a product to a cart, or 0.75 lbs.

Why: Previously, prices and promotions weren’t applied correctly or at all when fractional quantities were added. The Approaching Discounts up-sell messaging also calculates and displays correctly when fractional quantities are added to the cart. Prices and promotions are set up in the context of quantity 1 and the quantity 1 price is used for calculating fractional quantities prices and discounts. You can use Product order attributes such as Minimum Order Quantity and Step Quantity to let your shoppers purchase items in fractional quantities. This new option is helpful for merchants with stores that allow customers to select quantities that aren't whole numbers.

Where: This change applies to the Salesforce B2C Commerce 21.1 release.