---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86d47d9c2e8c876b225957ca22538b40bd06d3dba61dd796c25277b48063884e
title: Configure Pricing Designer (Install)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_configure_vlocity_pricing_designer__install_.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_configure_vlocity_pricing_designer__install_.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f6a4c471112ec55ee574d98703e620ac37ec381e725887009d63ccc8121430e
description: To use the Pricing Designer, assign a page layout, rename the Promotion tab, and verify the pricing tabs are visible. The Pricing Designer provides a unified user experience with improved efficiency and agility to create and maintain product pricing, promotions, and associated rules, giving both business and IT users access to the pricing management capabilities they need.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Configure Pricing Designer (Install)

To use the Pricing Designer, assign a page layout, rename the Promotion tab, and verify the pricing tabs are visible. The Pricing Designer provides a unified user experience with improved efficiency and agility to create and maintain product pricing, promotions, and associated rules, giving both business and IT users access to the pricing management capabilities they need.

In Spring '22 and later releases, the following configuration steps are automated:

- Set up the Pricing Designer Lightning App.
- Set up the Lightning record pages for all related objects.
- Assign page layouts for all objects except for Pricing Plan Step, Pricing Variable, and Pricing Variable Binding.
- Set up the Compact Layout (Highlights Panel) for related objects.
- Remove actions from Page Layout.
- Assign the **Default Price List** field to **Catalog Layout (Vlocity)** page layout.
- Assign Implementation Name and Method Name columns to the Pricing Plan table.
- Assign **New Promotion** and **New Discount** buttons to the list view for the Promotion object.

The following steps aren’t automated and must be performed manually if necessary.

- **[Set Up the Vlocity Pricing Designer](https://help.salesforce.com/s/articleView?id=ind.comms_set_up_the_vlocity_pricing_designer.htm&release=264.0.0&type=5)**  
    Perform the following steps to ensure the Pricing Designer displays the correct page layouts and compact layouts.
- **[Display Tabs in Pricing Designer](https://help.salesforce.com/s/articleView?id=ind.comms_display_tabs_in_pricing_designer.htm&release=264.0.0&type=5)**  
    Ensure the following tabs appear in the Pricing Designer: