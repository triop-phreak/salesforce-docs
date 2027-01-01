---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6681cea4aff0f5e57b64ba8b0f5cc193ba9d98045f79890941cc45966f250259
title: Build the Customer Portal for Advertising Sales Management Self-Care
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_selfcare_build_customer_portal.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_selfcare_build_customer_portal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 26e7295c2f87388e3087bb3791d2460eb306f89c478bcfd07dd11149d83d1731
description: Use the Digital Experiences Platform to build your Advertising Sales Management Self-Care customer portal. Your customers use this site to create accounts and media plans, and to monitor and modify their ad campaign.
products:
  - Media
release: "264"
---
# Build the Customer Portal for Advertising Sales Management Self-Care

Use the Digital Experiences Platform to build your Advertising Sales Management Self-Care customer portal. Your customers use this site to create accounts and media plans, and to monitor and modify their ad campaign.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

To build the customer portal, complete the following steps:

1. From the admin console, go to **Settings** and click **Setup**.
2. In Quick Find, enter **Sites** and click **All Sites** under Digital Experiences.
3. Click **Builder** corresponding to your Advertising Sales Management Self-Care site.
4. In the sidebar menu, click **Settings**.
5. Activate the Community.
6. Under **Theme**, click **Change** and then select **Jepson**.
7. Click **Activate Theme**.
8. In the sidebar menu, click **Settings**.
9. Under **Security & Privacy**, select **Allow framing by any page (No protection)** for Clickjack Protection Level.
10. Select **Relaxed CSP: Permit Access to Inline Scripts and Allowed Hosts** for Security Level. Click **Allow**.
11. Under **Theme**, select **Configure**, and then click **New Theme Layout**.
12. Create a theme layout for each of the following:
    
    1. ASM FAQ
    2. ASM How It Works
    3. ASM Success Stories
    
    Ensure that you select **Show Hero** in each of these layouts, and deselect **Show Hero** in the Default Theme Layout. You can do this by clicking the gear icon (Edit properties) next to each theme layout.

Next, complete each of these tasks starting with configuring the components for your community pages.

- **[Configure Community Page Components for Advertising Sales Management Self-Care Pages](https://help.salesforce.com/s/articleView?id=ind.media_asm_selfcare_community_pages_components.htm&release=264.0.0&type=5)**  
    To create your community pages in Advertising Sales Management Self-Care, configure the appropriate components in the page layout in the Digital Experience Portal.
- **[Set Up Navigation Menu for Self-Care Customer Portal](https://help.salesforce.com/s/articleView?id=ind.media_asm_selfcare_navigation_menu_setup.htm&release=264.0.0&type=5)**  
    Use the Digital Experiences Portal Builder to edit the navigation menus across your Advertising Sales Management Self-Care customer portal.
- **[Create and Assign Audiences to the Self-Care Portal Navigation Menu](https://help.salesforce.com/s/articleView?id=ind.media_asm_selfcare_create_and_assign_audiences_to_navigation_menu.htm&release=264.0.0&type=5)**  
    Advertising Sales Management Self-Care uses customized navigation menus. You must assign audiences to the navigation menus in the Digital Experiences Portal Builder to make sure that each user sees the appropriate menu options.
- **[Update Self-Care Customer Portal CSS](https://help.salesforce.com/s/articleView?id=ind.media_asm_selfcare_update_the_customer_portal_css.htm&release=264.0.0&type=5)**  
    Update the Advertising Sales Management Self-Care customer portal CSS.