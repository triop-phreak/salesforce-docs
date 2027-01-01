---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b73f961fc8e73eca3f4ea3dc020259376f8e6578ed3e22b82d54bf12156d20a1
title: Configure Vlocity Pricing Designer (Upgrade)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_configure_vlocity_pricing_designer__upgrade_.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_configure_vlocity_pricing_designer__upgrade_.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3fbfa969834905a3ddfa7b19d82bbc60e994e7bbda0d5013fd20625dc9d4ef0e
description: To use the Vlocity Pricing Designer, assign a page layout, rename the Promotion tab, and verify the pricing tabs are visible. The Vlocity Pricing Designer provides a unified user experience with improved efficiency and agility to create and maintain product pricing, promotions, and associated rules, giving both business and IT users access to the pricing management capabilities they need.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Configure Vlocity Pricing Designer (Upgrade)

To use the Vlocity Pricing Designer, assign a page layout, rename the Promotion tab, and verify the pricing tabs are visible. The Vlocity Pricing Designer provides a unified user experience with improved efficiency and agility to create and maintain product pricing, promotions, and associated rules, giving both business and IT users access to the pricing management capabilities they need.

For Spring '22 and later releases, the following configuration steps are automated:

- Set up the Lightning record pages for all related objects.
- Assign page layouts for all objects except for Pricing Plan Step, Pricing Variable, and Pricing Variable Binding.
- Set up the Compact Layout (Highlights Panel) for related objects.
- Remove actions from Page Layout.
- Assign the **Default Price List** field to **Catalog Layout (Vlocity)** page layout.
- Assign Implementation Name and Method Name columns to the Pricing Plan table.
- Assign **New Promotion** and **New Discount** buttons to the list view for the Promotion object.
- Assign a Page Layout to the profile and record type

The following steps aren’t automated and must be performed manually if necessary.

- **[Set Up the Vlocity Pricing Designer (Upgrade)](https://help.salesforce.com/s/articleView?id=ind.comms_set_up_the_vlocity_pricing_designer_upgrade.htm&release=264.0.0&type=5)**  
    Perform the following steps to ensure the Pricing Designer displays the correct page layouts and compact layouts.
- **[Display Tabs in Pricing Designer (Upgrade)](https://help.salesforce.com/s/articleView?id=ind.comms_display_tabs_in_pricing_designer_upgrade.htm&release=264.0.0&type=5)**  
    Ensure the following tabs appear in the Pricing Designer: