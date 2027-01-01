---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e706154603c3aa4a5f451f4e148bfa6beeedb475367cc464c97592de3a3ce8a4
title: Customize the Refreshed Commerce App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_refreshed_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_refreshed_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 872448e8143a7cb8634b1e444f366002656c688c6ceb14769f283c11348396c4
description: In Summer ’24, Salesforce introduced a refreshed Commerce app with enhanced navigation and features designed to simplify online store management. If you've been using the Commerce Storefront Console app and have customized pages, you can add those custom pages to the refreshed app. You can also modify the navigation for the refreshed app.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Customize the Refreshed Commerce App

In Summer ’24, Salesforce introduced a refreshed Commerce app with enhanced navigation and features designed to simplify online store management. If you've been using the Commerce Storefront Console app and have customized pages, you can add those custom pages to the refreshed app. You can also modify the navigation for the refreshed app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. If you've been using the Commerce Storefront Console app and have customized the Commerce home, store home, or a record page, you can add those pages to the refreshed app.
    1. From Setup, in the Quick Find box, enter Lightning App Builder, and then select Lightning App Builder.
    2. Next to the customized page, click **Edit**.
    3. Click **Activation**.
    4. Choose **App Default** and click **Assign to Apps**.
        
        ![Activate page modal](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_activate_page.png)
    5. Select **CommerceV2** and click **Next**.
        
        ![Selecting commerce app](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_select_app.png)
    6. Click **Next**.
    7. Repeat these steps for each record, store home, or commerce home page that you want to use in the refreshed app.
    8. Exit the Lightning App Builder.
2. Make your customized store home or commerce home page visible in the refreshed app.
    
    This step isn’t required for customized record pages after completing the previous step.
    
    1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/gear.png) at the top of the page, and then select **Setup**.
    2. In the Quick Find box, enter App Manager, and select **App Manager**.
    3. Locate the row that has Commerce as the App Name and CommerceV2 as the Developer Name, and click **Edit** from the dropdown.
        
        ![App manager](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_app_manager.png)
    4. Select **Navigation Items**.
    5. Move the pages that you want to make visible from Available Items to Selected Items.
        
        The Stores (plural) item represents your customized store page. Store (singular) is the page that’s already in the refreshed app.
        
        ![Selected items in app settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_nav_items.png)
    6. Save your changes and exit the Lightning App Builder.
        
        The pages that you selected now appear as tabs in the refreshed app. If you don’t see the tabs, log out and log in again.
3. (Optional) Modify the navigation for your refreshed app.
    
    These changes apply only to your own usage, and not to other users.
    
    1. In the top right of the store home or any record page, click the pencil icon.
    2. Reorder or add navigation items.
        
        See [Personalize the Navigation Bar in Lightning Experience](https://help.salesforce.com/s/articleView?id=xcloud.user_userdisplay_tabs_lex.htm&language=en_US).
        
        When you customize the navigation, the store context that you’re working in doesn’t persist between navigation tabs. For example, if you change stores in the Store tab and then go to the Products workspace, you must change the store there too.
        
        ![Commerce app navigation customization](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_edit_nav.png)

#### See Also

- [Activate Lightning Experience Record or Home Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages_activate.htm&type=5&language=en_US)
- [View and Edit Assigned Apps in Profiles](https://help.salesforce.com/s/articleView?id=https://help.salesforce.com/s/articleView?id=platform.users_profiles_assigning_apps.htm&type=5&language=en_US)