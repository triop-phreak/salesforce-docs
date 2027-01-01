---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cfb80c241aa9815475fbbad2efea96e84e3483284a1fea39e57b5e0d5adcc727
title: Add Taxes and Fees to Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_add_taxes_and_fees_to_products_608447.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_add_taxes_and_fees_to_products_608447.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b0cd2b15b8653ce813376efffa4de279cf0255c4ce089791e18e0c574f0b628
description: Add existing taxes and fees to root products, insured item specs, insured party specs, and coverage specs.
products:
  - Insurance
release: "264"
---
# Add Taxes and Fees to Products

Add existing taxes and fees to root products, insured item specs, insured party specs, and coverage specs.

You can also create new taxes and fees on specific products and child specs.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

We recommend that you not attach a tax or fee to a coverage, insured item, or insured party (product child item) if the tax or fee is calculated by a Calculation Procedure or an Integration Procedure.

For product child items that are part of insurance products that can create multi-instance quotes and policies, a tax or fee that uses a Calculation Procedure or Integration Procedure can instantiate many times. This can cause Vlocity to hit its SQL limit.

You can attach taxes or fees to a product child item that won't be attached to any root product intended for multi-instance use.

1. Add an existing tax or fee to a product:
    1. On the Product Detail page, click the Taxes and Fees tab.
    2. On the right side of the tab, click **Add**.
    3. On the Add Taxes and Fees window, choose the tax(es) or fee(s) you want to add by checking the box on the left.
    4. Click **Select**.
2. Or, add a new tax and fee to a product:
    1. On the Product Detail page, click the Taxes and Fees tab.
    2. On the right side of the tab, click **Add**.
    3. On the Add Taxes and Fees window, click Create Tax and Fee Record.
    4. Fill out the New Tax and Fee
    5. Click **Select**.