---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9393e94fbb4e2471bb4a4e8e91106f059035cf614dd0e0ef8f03db2fba957c36
title: Configure App Navigation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_builder_app_navigation.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_builder_app_navigation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3a40ddedcb5360510858d498a0f4a22d7eccba40d03283ce5ca3cf693862ad17
description: Users can navigate your branded mobile Experience Cloud app through various methods, depending on how you configure app navigation.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Configure App Navigation

Users can navigate your branded mobile Experience Cloud app through various methods, depending on how you configure app navigation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: Lightning Experience</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: production only (not sandbox)</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5428e59">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5428e59 ">To create and modify a Mobile Publisher project:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5428e59 ">Manage mySalesforce Apps</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5428e59 ">To create and modify a site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5428e59 ">Create and Set Up Experiences</td>

          </tr>
        </tbody>
      </table>

To navigate your mobile Experience Cloud app, your users can use:

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png)

Note In Experience Builder, the features in the Additional Navigation Options section (**Settings** | **Mobile Publisher** | **Navigation**) are available only for Aura sites on the Customer Account Portal, Partner Central, Customer Service, and Help Center templates. The additional navigation options are visible in the settings for LWR sites, but aren’t yet supported in apps created with Mobile Publisher for the LWR platform.

- Navigation tab bar ![bottom navigation tab bar](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/nav_tab_bar.png). Shows navigation tabs across the bottom of the screen.
- Hamburger menu ![hamburger menu for navigation](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/hamburger_menu.png). The default navigation method.
    - The menu items of the hamburger menu are inherited from the Navigation Menu component.
    - If you implement the navigation tab bar, you can hide the hamburger menu so that the navigation tab bar is the main method of navigation.
- Back button ![back button.png](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/back_button.png). The back button is an iOS-specific feature. Android apps have their own standard back button, provided by the Android operating system.
    - The iOS back button is available only for standard Experience Builder themes. Custom themes don't display the back button.
    - By default, the iOS back button replaces the hamburger menu on all pages except the home page. But you can configure your iOS app to show both the hamburger menu and the back button on all pages.

To configure the navigation in your mobile Experience Cloud app:

1. In Experience Builder, go to **Settings** > **Mobile Publisher**.
2. Click **Navigation**.
    
    ![Navigation Tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/branded_apps_nav_configuration.png)
3. To include the navigation tab bar, set up and style the navigation tabs.
4. If you want to hide the hamburger menu when using the navigation tab, for iOS and Android, unselect **Show hamburger menu**.
5. For iOS only, select
    1. **Show only back button** to show only the back button in your app.
    2. **Show both hamburger menu and back button** to show both the hamburger menu and the back button on all pages.
6. Publish your site.

#### See Also

- [Set Up the Navigation Tab Bar](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_mobile_tab_bar_commun.htm&release=264.0.0&type=5 "In your branded Experience Cloud mobile app, the navigation tab bar is fixed at the bottom of the screen, with two pre-configured tabs: Home and User Settings. Customize the navigation tab bar by adding more tabs, and adjust the look and feel of the tabs to match your branding. And if you don't want the navigation tab bar, you can disable it.")
- [_Experience Cloud Help_: Navigation Menu](https://help.salesforce.com/s/articleView?id=experience.rss_setup_nav_menu.htm&type=5&language=en_US)