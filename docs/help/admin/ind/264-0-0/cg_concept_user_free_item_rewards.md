---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 646280a01e95c4daefe37cd8f6be9ca9d00056a1fd9aca6264a4ef76500e1d1c
title: Free Item Rewards for Promotions (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_user_free_item_rewards.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_user_free_item_rewards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ec79d02a3908a5d6b8dc0bdb50b7bd4f2fc8b13ec9ee275be4f55e5f11db96c
description: You can select different products or quantity for free. When you tap a free item, the system shows a list of products that you can add as a free item.
products:
  - Consumer Goods
release: "264"
---
# Free Item Rewards for Promotions (Enhanced Model)

You can select different products or quantity for free. When you tap a free item, the system shows a list of products that you can add as a free item.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

Depending on the reward configuration, the system determines free item rewards. Valid free item rewards are grouped as either Reward Products or Classification.

The quantity of free item rewards is based on the default value of the promotion reward. Ensure that the maximum quantity of total reward products is below the default quantity of the reward that's defined in the Default Value field of a promotion reward.

The system validates the products that are added through free item rewards and adds them to an order only if a product fulfills these criteria:

- Products are active and valid.
- The Unit of Measure (UoM) that's specified in a free item reward assignment is a valid product UoM and the Order Ability field is selected.
- Product type isn't Asset Type.
- Product isn't a competitor's product.

When a free item reward is modified for an open order, then the related reward product also changes. The possible scenarios are:

- If a free item reward is deleted or updated from a promotion, then the system updates the related reward products accordingly.
- If a free item reward is added in a different UoM, then the system shows the details of all the UoMs of a line item.