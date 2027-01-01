---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 340b8a8128e596b0f87875693c36f045eebc34acd7b8c5ffb1bf7763e5c3af32
title: Deep Product Cloning for Insurance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_deep_product_cloning_ins.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_deep_product_cloning_ins.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 38da223b443476c0e238ef4b552f680fd4d735119f17232016fd2c0649eccda3
description: You can configure Insurance to deep clone an insurance policy product. A deep clone includes the coverage specs, insured item specs, rating facts, rules, attributes, and pricebook entries of the policy product.
products:
  - Insurance
release: "264"
---
# Deep Product Cloning for Insurance

You can configure Insurance to deep clone an insurance policy product. A deep clone includes the coverage specs, insured item specs, rating facts, rules, attributes, and pricebook entries of the policy product.

Insurance uses a custom Visualforce page to deep clone policy products.

You can either configure Insurance to override the existing Clone button on the Product page, or you can leave the Clone button as is and create a custom button for deep cloning on the Product page.

## Override the Existing Clone Button

To configure Insurance to override the existing Clone button on the Product page, follow these steps.

1. From Setup, in Object Manager, find and select **Product**.
2. Click **Buttons, Links, and Actions**.
3. From the Action menu for Clone, select **Edit**.
4. Select **Visualforce Page**, then specify **InsuranceProductCloner**.
5. Click **Save**.

## Create a Custom Deep Clone Button

To leave the Clone button as is and create a custom button for deep cloning on the Product page, follow these steps.

1. From Setup, in Object Manager, find and select **Product**.
2. Click **Buttons, Links, and Actions**.
3. In **Content Source**, select **Visualforce Page**.
4. In the **Content** field, select **InsuranceProductCloner**.
5. Specify a **Label** and a **Name**.
6. Click **Save**.