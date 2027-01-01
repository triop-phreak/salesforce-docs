---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4618db7bff081d664fbe6b35fa3c5f772afcfed7dc49f49c09c1c51d1c3e5328
title: Configure Internal Users for Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/commerce_configure_internal_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.commerce_configure_internal_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2dc77760edff880a92c5049c4594700ad2fda87d63604e08b881d514a0195551
description: Several internal users are involved in creating stores. System administrators perform Salesforce configuration tasks. Commerce admins perform commerce administration tasks, and merchandisers design and manage the storefront, import products, and configure search. Create a profile for these internal users, and then use the profile to create the users, assigning the appropriate permission set for each type of user.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Configure Internal Users for Commerce

Several internal users are involved in creating stores. System administrators perform Salesforce configuration tasks. Commerce admins perform commerce administration tasks, and merchandisers design and manage the storefront, import products, and configure search. Create a profile for these internal users, and then use the profile to create the users, assigning the appropriate permission set for each type of user.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)

Note When configuring profiles, some admins prefer to work in the original profile user interface while others prefer the enhanced profile user interface. To ensure that all the profile settings are easily accessible, we recommended you [Disable Enhanced Profile User Interface](https://help.salesforce.com/s/articleView?id=xcloud.os_disable_enhanced_profile_user_interface.htm&language=en_US).

These instructions assume you're working with the original profile user interface.

To configure internal users, system administrators must clone the Identity User profile as the Commerce Business User Profile. When creating a commerce admin user, assign the Commerce Admin permission set. When creating a merchandiser user, assign the Merchandiser permission set.

1. Clone the Identity User profile.
    1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/gear.png) at the top of the page, and then select **Setup**.
    2. In the Quick Find box, enter Profiles, and then select **Profiles**.
    3. Next to Identity User, select **Clone**.
    4. For Profile Name, enter Commerce Business User Profile.
        
        You can choose another name, but keep in mind that this profile is used for your internal users.
    5. Click **Save**.
2. Configure the profile that you created.
    1. On the Profiles page, click **Edit** next to the profile you created.
    2. In the Custom App Settings section, for the Commerce app and in the Digital Experiences app, select **Visible**.
    3. In the Tab Settings section, change these items to **Default On**.
        
        - Accounts
        - Buyer Groups
        - Catalogs
        - Categories
        - CMS Channels
        - CMS Workspaces
        - Commerce Setup
        - Customer Workspace
        - Entitlement Policies
        - Guest Buyer Profile
        - Order Delivery Methods
        - Orders
        - Order Summaries
        - Price Adjustment Schedules
        - Price Books
        - Pricing Workspace
        - Promotion Workspace
        - Products
        - Product Workspace
        - Store Price Books
        - Stores
    4. Click **Save**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)

Note Both the Commerce Admin permission set and the Merchandiser permission set allow access to buyer groups. Users who have access to buyer groups also have read access to all related buyer group members.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_important.png)

Important To allow self-registration on stores to work correctly, make sure all internal users who create stores are assigned to a role.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)

Note To specify which internal users can access which stores, contact your account executive.

#### See Also

- [Profiles](https://help.salesforce.com/s/articleView?id=platform.admin_userprofiles.htm&type=5&language=en_US)