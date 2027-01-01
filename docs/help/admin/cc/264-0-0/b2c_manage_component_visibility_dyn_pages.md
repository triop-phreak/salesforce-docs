---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d83ca3c264fc07f58b1d0e60a7f5f2392bd804e67ab3286412311c42dd131694
title: Show Components by Category on Product List and Product Detail Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_manage_component_visibility_dyn_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_manage_component_visibility_dyn_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a0af76b2248c040a45962691a89c23c03e989d2f5148819a856b4ba1c1b5df77
description: Show different components on a B2C Commerce Page Designer Product List or Product Detail template page based on the category being rendered. This applies to pages that use category as their dynamic attribute. For example, specify that a certain component appears when the category is women’s clothes and a different component appears when the category is electronics.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Show Components by Category on Product List and Product Detail Pages

Show different components on a B2C Commerce Page Designer Product List or Product Detail template page based on the category being rendered. This applies to pages that use category as their dynamic attribute. For example, specify that a certain component appears when the category is women’s clothes and a different component appears when the category is electronics.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

A component appears on a page only if the category you target for that component renders and all other targeting criteria for the component are met. For example, you target a component for men’s shoes. You select the customer group Big Spenders and a schedule that includes just the month of December. The component is displayed on the page only when the category rendered is men’s shoes, the customer group is Big Spenders, and the date is in December.

1. From the visual editor, open the page.
2. Click **Page Structure**, and then click a component.
3. In the component settings, click the arrow next to the component name, and select **Targeting**.
4. Under **Categories**, click **\+ Assign**.
5. Select the categories for which you want the component to be visible.
    
    Make sure you assign the categories you select to the page. Use the **Add** feature to select any category, even categories that aren’t assigned.
    
    ![Add categories to a component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_page_designer_add_categories.png)
    
    You target the component only for categories you explicitly select. Subcategories aren’t implicitly selected.
    
    If you select multiple categories, the component is visible whenever any of the categories renders.
6. Click **Apply** to close the **Select Categories** window.
7. Click **Apply** to apply the changes for the component.

#### See Also

- [Create Visibility Rules for Components (Video)](https://salesforce.vidyard.com/watch/RKbCtodF1YXq8gNBgGjkvV)
- [Set Component Visibility and Targeting](https://help.salesforce.com/s/articleView?id=cc.b2c_create_visibility_rules_components.htm&release=264.0.0&type=5 "Control which components appear on a B2C Commerce storefront. Show components only to specific customer groups, during certain times, or for specific locales, or target a component for a campaign or promotion.")
- [Create a PLP Template for Page Designer](https://help.salesforce.com/s/articleView?id=cc.b2c_create_plp_pdp_templates.htm&release=264.0.0&type=5 "In B2C Commerce Page Designer, a Product List or Product Detail page template is a single page that you reuse across multiple categories and products. When a Product List or Product Detail page is required in the B2C Commerce storefront, the template page assigned to the category appears, populated with the appropriate product information. This procedure walks through building a Product List template from the Storefront Reference Architecture (SFRA) reference components and assigning it to a category.")