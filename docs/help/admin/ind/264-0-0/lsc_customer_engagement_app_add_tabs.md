---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a3746f35c7e856403f22eddedb12fd47fafb0576e9c2154d2222e21d978b5755
title: Add Tabs to the Life Sciences Commercial App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_customer_engagement_app_add_tabs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_app_add_tabs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fde36f7a0a3296e0bb57c65719f2b3ff92d02fd626d78a5b2c36587a123f9953
description: The Life Sciences Commercial app in your Salesforce org shows the Home, Admin Console, and Accounts tabs by default. Add Customer Engagement tabs such as Calendar, Intelligent Content, and Visits to the app. The app is only available in your org after you install the Customer Engagement managed package.
products:
  - Life Sciences
release: "264"
---
# Add Tabs to the Life Sciences Commercial App

The Life Sciences Commercial app in your Salesforce org shows the Home, Admin Console, and Accounts tabs by default. Add Customer Engagement tabs such as Calendar, Intelligent Content, and Visits to the app. The app is only available in your org after you install the Customer Engagement managed package.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d44430e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44430e68 ">To add tabs to an app in App Manager:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44430e68 ">View Setup and Configuration, Customize Application, and Modify All Data</td>

          </tr>
        </tbody>
      </table>

Not all tabs available in your org are available for the Life Sciences Cloud mobile app. Here are the page types that Life Sciences Customer Engagement supports as tabs.

- List Views. For example, Visits, Inquiries, and Events.
- Lightning Components must be either inside the home page or a flexipage tab. However, you can add these components as separate tabs.
    - Accounts = lsc4ce\_\_AccountFilter
    - Calendar = lsc4ce\_\_Planner
    - Content = lsc4ce\_\_IntelligentContent
    - (Mobile only) MyTeam = lsc4ce\_\_MyTeamTab
    - Sales Data = lsc4ce\_\_SalesData
- Home. The standard Home Page is the only template that currently works on mobile. Standard Home = standard-home

Here are the Lightning page templates that the Life Sciences Cloud Mobile app supports:

- App page: One Region
- Home page: Standard Home Page
- Record page: Header and One Region
- Flexipage: Header and One Region, Header and Right Sidebar

#### See Also

- [Generate Metadata Cache](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_generate_metadata_cache.htm&release=264.0.0&type=5 "Sync your configuration changes to the Life Sciences Cloud Mobile app by generating a metadata cache. This generated metadata cache includes object schemas and metadata definitions that the mobile app stores locally to support both online and offline modes. Generate a new metadata cache whenever you update Lightning record pages, page layouts, object or schema changes, new or modified feature settings, or permission updates.")

## Add Customer Engagement Tabs to the Life Sciences Commercial App

Add tabs for Customer Engagement to the Life Sciences Commercial app in your Salesforce org.

1. From Setup, use the Quick Find box to search for and select **App Manager**.
2. Click **Edit** next to Life Sciences Commercial.
3. Select **Navigation Items**.
4. From the list of Available Items, move the tabs you want to show in the app to the list of Selected Items.
    
    The Navigation Items page includes two Calendar tabs in the list of Available Items. Make sure to select the Calendar tab that's relevant to Customer Engagement.
    
    ![The correct Calendar tab to move from Available Items to Selected Items](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_calendar_tab_app_manager.png)
5. To give your users access to the app, select **User Profiles**, and then move the user profiles from the Available Profiles list to the Selected Profiles list.
6. Save your changes.
7. From Setup, use the Quick Find box to search for and select **Profiles**. For each user profile that you selected earlier: under Object Settings, verify that the tab settings are set to **Default On** for each tab that you selected earlier. If not, select the object, click **Edit**, change the setting under Tab Settings, and save your change.
8. From the App Launcher, go to the Life Sciences Commercial app to view the tabs.

**Required for Mobile** If you've set up the Life Sciences Cloud mobile app: after you configure tabs, generate the metadata cache for your updates to take effect in the mobile app. To learn more, see [Customize the Life Sciences Cloud Mobile App](https://help.salesforce.com/s/articleView?id=ind.lsc_configure_customer_engagement_mobile_app_admin_console.htm&release=264.0.0&type=5 "Help your field teams manage their daily tasks efficiently using the Life Sciences Cloud Mobile app. Configure object metadata cache settings, application settings, profile-based configurations, and UI customizations to control data access, feature behavior, and the overall mobile app experience for your organization.").

## Add Tabs from Custom Objects to the Life Sciences Commercial App

Create custom objects to track and store data that’s unique to your organization. Add custom object tabs to the Life Sciences Cloud Commercial app and to the Life Sciences Cloud mobile app.

1. From the Object Manager tab in Setup, click **Create | Custom Object**.
2. Complete the fields for your custom object and configure its features, then save your changes.
3. Create a tab for the custom object.
    1. From Setup | Home, use the Quick Find box to search for and select **Tabs**.
    2. From the Custom Tabs section, click **New**.
    3. In Object, select the custom object you created.
    4. In Tab Style, select a tab style for the custom object.
    5. Click **Next**.
    6. Accept the tab visibility as **Default On** for all profiles, or select **Default Off** or **Tab Hidden** for specific profiles.
    7. Click **Next**.
    8. Make the new tab available to all custom apps or specific custom apps, then save your changes.
4. Verify that the required user profiles have access to the new custom objects.
    1. From Setup, use the Quick Find box to search for and select **Profiles**.
    2. Select a profile for which you want to make the tab available, then select **Object Settings**.
    3. Select the custom object you created, click **Edit**, and then configure the object permissions (Read, Create, Edit, Delete etc) for the profile.
    4. Save your changes.
    5. Repeat the steps for each profile that you want to give access to the tab.
5. Add the custom tab to the Life Sciences Commercial app.
    1. From Setup, use the Quick Find box to search for and select **App Manager**.
    2. Click **Edit** next to Life Sciences Commercial.
    3. Select **Navigation Items**.
    4. From the list of Available Items, move the custom tab you created to the list of Selected Items.
    5. To verify your users have access to the app, select **User Profiles**, and if necessary, move user profiles from the Available Profiles list to the Selected Profiles list.
    6. Save your changes.
6. Create the database schema for the custom object. Follow the steps in [Create Object Metadata Cache Configuration](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_create_object_metadata_cache_configuration.htm&release=264.0.0&type=5 "The Life Sciences Cloud Mobile app doesn’t automatically load all Salesforce objects and related data. Configure the object metadata cache to define which objects the mobile app stores locally and whether data syncs one-way or two-way between your Salesforce org and the mobile app. This configuration makes sure your sales reps have access to the data they need in the mobile app.").
7. Generate the metadata cache for the required profiles. Follow the steps in [Generate Metadata Cache](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_generate_metadata_cache.htm&release=264.0.0&type=5 "Sync your configuration changes to the Life Sciences Cloud Mobile app by generating a metadata cache. This generated metadata cache includes object schemas and metadata definitions that the mobile app stores locally to support both online and offline modes. Generate a new metadata cache whenever you update Lightning record pages, page layouts, object or schema changes, new or modified feature settings, or permission updates.").
8. Verify the custom object appears in the top navigation bar of the Life Sciences Commercial app.