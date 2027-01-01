---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c079fb64990c56e376b4a295e639921d2494096dd4c9719dea600d4cf6ca6a38
title: Set Component Visibility and Targeting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_create_visibility_rules_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_create_visibility_rules_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b03fac2c7bf1e9e041b57c7233887ceaa4428fbfc0a9f26070af4e6cd83fc67
description: Control which components appear on a B2C Commerce storefront. Show components only to specific customer groups, during certain times, or for specific locales, or target a component for a campaign or promotion.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Set Component Visibility and Targeting

Control which components appear on a B2C Commerce storefront. Show components only to specific customer groups, during certain times, or for specific locales, or target a component for a campaign or promotion.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

If you target a component for a campaign or promotion, any visibility rules you configured for the component based on customer group or schedule are overridden. If the campaign or promotion you assign to the component includes visibility rules based on customer group or schedule, those rules are used for the component. In that case, the campaign or promotion you assign determines the customer group and schedule, if any.

Watch this video to see how to set component visibility.

If you can’t watch the video in full screen, open this link in a new tab: [Create Visibility Rules for Components in Page Designer](https://salesforce.vidyard.com/watch/RKbCtodF1YXq8gNBgGjkvV).

1. In Business Manager, click **App Launcher**, and then select **Merchant Tools** | **Site** | **Content** | **Pages**.
2. Open a page in your storefront.
3. Click a component.
4. In the component settings, click **Settings**, and then click **Custom Targeting**.
    
    ![Custom targeting settings for a component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_page_designer_custom_targeting.png)
5. Choose how to target the component.
    - To make the component visible by customer group, locale, or schedule, select **Custom Targeting**. Then select the customer groups, select the locales, and enter the dates and times during which you want the component to be visible.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
        
        Note See [Create a Customer Group in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_a_customer_group.htm&language=en_US) for information about customer groups.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
        
        Note Be sure to select locales that your site supports.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
        
        Note The times correspond to the time zone of your site.
    - To target the component for a campaign or promotion, select **Add to Campaign** or **Add to Promotion**, select the campaign or promotion from the dropdown list, and then click **Apply**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
        
        Note To filter the list of campaigns and promotions displayed, type text in the Search field.
6. Click **Save** or **Save & Close**.
7. Click **Apply**.

#### See Also

- [Set Page Visibility and Targeting for a Page Designer Page](https://help.salesforce.com/s/articleView?id=cc.b2c_create_visibility_rules.htm&release=264.0.0&type=5 "Control when and to whom a B2C Commerce Page Designer page is visible. Make the page visible only to certain customers or only during certain dates and times, or target the page for a campaign or promotion. Build customer groups to include, or exclude, specific regions or locales.")
- [Show Components by Category on Product List and Product Detail Pages](https://help.salesforce.com/s/articleView?id=cc.b2c_manage_component_visibility_dyn_pages.htm&release=264.0.0&type=5 "Show different components on a B2C Commerce Page Designer Product List or Product Detail template page based on the category being rendered. This applies to pages that use category as their dynamic attribute. For example, specify that a certain component appears when the category is women’s clothes and a different component appears when the category is electronics.")
- [Preview Page Designer Pages](https://help.salesforce.com/s/articleView?id=cc.b2c_preview_pd_page_task.htm&release=264.0.0&type=5 "Preview a B2C Commerce Page Designer page as specific customers see it, on certain dates, or when they arrive from a URL with a particular source code. You can also preview the page on different devices, at custom pixel dimensions, and in portrait or landscape orientation.")

## Add More Components

Add more components to the B2C Commerce Page Designer region.

1. Add as many components to the region as you want.
2. Click the Page Structure icon.
    
    ![Icon for Page Structure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_page_designer_page_structure_icon.png)
3. Expand the region that holds the components.
    
    ![Regions of the page with designations indicating components present and maximum visible.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_page_structure.png)
    
    All components that you've added to the region appear in the list.

Whether a component appears depends on how you've set the targeting rules. It also depends on whether the region has a maximum number of components allowed, as indicated in the Page Structure view. For example, 1/5 on the Top Content Region indicates that the region currently contains one component and a maximum of five components can be visible.

**Regions with a visibility maximum:** When the page loads, the system evaluates the list of components in the region from top to bottom and checks the visibility rules for each component. The number of components that appear in the storefront depends on the maximum visible components allowed for the region. For example, if the maximum is two, the first two components whose customer group, date, and locale all match the rules appear on the page. If fewer components match than the region's maximum allows, only the matching ones appear. If no components match, nothing appears in that region. A good practice is to place a component with no visibility rules at the bottom of the list to act as a fallback in case no other component matches.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Drag components in the Page Structure panel to change their order.

**Regions with no visibility maximum:** All components whose visibility rules match appear on the page at the same time.

#### See Also

- [Create Visibility Rules for Components (Video)](https://salesforce.vidyard.com/watch/RKbCtodF1YXq8gNBgGjkvV)