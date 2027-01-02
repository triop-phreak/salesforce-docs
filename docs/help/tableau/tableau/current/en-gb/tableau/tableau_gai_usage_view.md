---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 92872b42b5e43798f6c73f5755a278546aa241909195bcfeddd79e3ab53adec6
title: View Credit Consumption
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/tableau/tableau_gai_usage_view.md
canonical_url: https://help.tableau.com/current/tableau/en-gb/tableau_gai_usage_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3351aa10e2afba4550a823ead71932eb9b5f762be0b2062bf19de0e313a537aa
description: How to view Einstein AI credit consumption in Tableau Cloud using Digital Wallet and Data 360.
products:
  - Tableau Cloud
---
[Skip to main content](#main-content)

# View Credit Consumption

> [!WARNING]
> 
> As of 14 October 2025, Data Cloud has been rebranded to Data 360. During this transition, you may see references to Data Cloud in our application and documentation. While the name is new, the functionality and content remains unchanged.

**Note**: Starting in October 2025, AI in Tableau no longer consumes Einstein Request credits for AI usage. Other services, such as Data 360 services, can still consume other types of credits. For more information, see [Einstein Request & Flex Credit Rate Card Updates FAQ](https://help.salesforce.com/s/articleView?id=005197697&type=1).

If you use generative AI features in Tableau, it may consume Data 360 credits if you’re using the Einstein data collection and Storage (also known as Audit Trail) feature. For more information about this feature, see [Generative AI Audit and Feedback Data](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_about.htm&type=5) in the Salesforce Help.

To help you keep track of your usage, you can use the following options:

**In Salesforce Data 360**:

- Use Digital Wallet to view the total number of Data 360 credits consumed and how many requests are remaining.
    
    **Note**: You may see a balance for Einstein Requests in your Digital Wallet. However, Einstein Requests will no longer be consumed by AI in Tableau features effective 6 October 2025.
- View pre-built dashboards to see the number of users, number of requests, weekly token usage and user feedback by feature area.

**In Tableau**:

- Connect to Data 360 and build visualisations using the data from Digital Wallet tables. For more information about how to connect to Digital Wallet data tables in Tableau, see [Query Digital Wallet Data in Tableau](https://help.salesforce.com/s/articleView?id=sf.wallet_query_tableau_data.htm&type=5) in the Salesforce help.

## View credit consumption with Digital Wallet

Digital Wallet is a free account management tool offered in Data 360 for your Salesforce org. It provides near real-time data and tools to help you manage your consumption usage. In the Digital Wallet home page, you can see a summary of the number of credits consumed and how many are remaining. You can also drill into the details to view a breakdown of usage by type, day and time. For more information about Digital Wallet, see [About Digital Wallet](https://help.salesforce.com/s/articleView?id=sf.wallet_about.htm&type=5) in the Salesforce help.

![The digital wallet summary page in Salesforce Data Cloud.](/tableau/current/en-gb/tableau/en-gb/Img/tab_gai_sf_digital_wallet_summary.png)

### Permissions

To access Digital Wallet in your Salesforce Org, you must be assigned the View Consumption permission. If your user profile is System Administrator, this permission is enabled by default, and you can access the Digital Wallet Consumption Cards to view your credit consumption usage.

As a System Administrator, you can add the View Consumption permission to a custom permission set. Then that permission set can be applied to various profiles and individual users. For more about custom permissions, see [Custom Permissions](https://help.salesforce.com/s/articleView?id=platform.custom_perms_overview.htm&type=5) in the Salesforce help.

You can also add the View Consumption permission to a User profile to give access to all users with that profile type. For more information about Digital Wallet permissions, see [Digital Wallet Permissions](https://help.salesforce.com/s/articleView?id=sf.wallet_permissions.htm&type=5) in the Salesforce help.

To enable this permission for a User profile, do the following:

1. In your Salesforce Org, in the top-right corner, select the Setup ![Salesforce setup gear icon](/tableau/current/en-gb/tableau/en-gb/Img/tab_gai_sf_setup_icon_19x20.png) icon.
2. Select Setup from the drop-down menu.
    
    ![The Salesforce setup menu option.](/tableau/current/en-gb/tableau/en-gb/Img/tab_gai_data_cloud_setup3.png)
3. In the Quick Find box, type Users, then select **Profiles** from the results.
    
    ![Salesforce Setup Users menu showing Profiles option.](/tableau/current/en-gb/tableau/en-gb/Img/tab_gai_sf_setup_user_profile_menu.png)
4. On the Profiles page, select the Profile Name of the type of user who should have the View Consumption permissions. Click on the Profile Name to open and edit the permissions for all users with that profile.
    
    ![Salesforce User Profiles page.](/tableau/current/en-gb/tableau/en-gb/Img/tab_gai_sf_setup_profiles.png)
5. In the user's Profiles page, scroll down to the System section, then select System Permissions.
    
    ![Salesforce User profiles settings page.](/tableau/current/en-gb/tableau/en-gb/Img/tab_gai_sf_setup_sys_permissions.png)
6. In the System Permissions page, click Edit.
    
    ![Salesforce System Permissions Edit option.](/tableau/current/en-gb/tableau/en-gb/Img/tab_gai_sf_setup_user_profiles_edit_permissions.png)
7. Scroll down to the permission View Consumption and select the Enabled tick box. Then click Save.
    
    ![Salesforce user Profiles page showing the System Permission "View Consumption" enabled.](/tableau/current/en-gb/tableau/en-gb/Img/tab_gai_sf_set_user_permission_dw.png)

### View Digital Wallet

You can navigate to Digital Wallet in your Salesforce Org via Consumption Cards in the App Launcher. For more information about accessing Digital Wallet, see [Access Digital Wallet](https://help.salesforce.com/s/articleView?id=sf.wallet_access.htm&type=5) in the Salesforce help.

1. In your Salesforce Org, in the top-right corner, click the App Launcher.
2. Type Consumption Cards in the search box, then select it from the results.
    
    ![Salesforce App Launcher showing Consumption Cards in the search box.](/tableau/current/en-gb/tableau/en-gb/Img/tab_gai_sf_view_dw.png)

## Monitor consumption usage with pre-built dashboards

Use the Einstein Generative AI Audit & Feedback dashboard to monitor the use of Tableau generative AI features. You can view and analyse weekly request counts and user engagement, user feedback and token consumption.

To access and use this dashboard, you must first turn on Einstein generative AI data collection and storage in your Salesforce Org. For more information about how to turn on Einstein generative AI data collection and storage in your Salesforce org, see [Configure your Salesforce Org](https://help.tableau.com/current/online/en-gb/setup_tabAI_site_setting.htm#configure-your-salesforce-org) and [Turn On Einstein Generative AI Data Collection and Storage](https://help.salesforce.com/s/articleView?id=sf.generative_ai_feedback_enable.htm&type=5) in the Salesforce help.

**Note**: If you don't see any results in your dashboard, check the AI in Tableau site setting and make sure you've signed in to your Salesforce org and turned on AI in Tableau for Tableau Cloud web authoring, Tableau Prep or Tableau Catalog. See [Configure AI in Tableau](https://help.tableau.com/current/online/en-gb/setup_tabAI_site_setting.htm#configure-tableau-ai). Results should appear within 24 hours.

![Einstein Generative AI Audit and Feedback dashboard.](/tableau/current/en-gb/tableau/en-gb/Img/tab_gai_sf_einstein_feedback_dashboard2.png)

To see the audit and feedback dashboard in Data 360, do the following:

1. In your Salesforce Org, click App Launcher, and in the search field, enter Data Cloud.
    
    ![The App Launcher menu in Salesforce showing the list of Apps.](/tableau/current/en-gb/tableau/en-gb/Img/tab_gai_sf_data_cloud.png)
2. In Data 360, in the top right, select the drop-down and select Dashboards from the list.
    
    ![Salesforce Data Cloud More menu.](/tableau/current/en-gb/tableau/en-gb/Img/tab_gai_sf_data_cloud_more_menu.png)
3. In Dashboards, in the left-hand pane, under FOLDERS, click All Folders.
    
    - In the search box, type Einstein.
    - Click on Einstein Generative AI Audit & Feedback
        
        ![Salesforce Org All Dashboards folder showing Einstein generative AI dashboard folders.](/tableau/current/en-gb/tableau/en-gb/Img/tab_gai_sf_dashboards_all_folders.png)
4. In the Einstein Generative AI Audit & Feedback folder, click Einstein Generative AI Audit & Feedback Data
    
    ![Einstein Generative AI Audit & Feedback dashboard link.](/tableau/current/en-gb/tableau/en-gb/Img/tab_gai_sf_dashboards_Einstein_AI_dashboard.png)

The Dashboard will open and will be added to your Recent list.