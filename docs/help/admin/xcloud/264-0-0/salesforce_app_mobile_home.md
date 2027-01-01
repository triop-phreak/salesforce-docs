---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12632e5de05fd137b8cf9baa918f4163c8901cd2b4da8d0f8c6be75bcb02022e
title: Enable Mobile Home for iOS and Android
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforce_app_mobile_home.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_mobile_home.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b8ca3fbe6a59c242ae277b9d3269fff37cfef60047c516a8957f7b7de2663ec0
description: Mobile Home is a set of configurable, dynamic cards that show personalized information for your users. When users open the Mobile Home page, they can see their reports, recent records, favorites, and more. Each card shows information that’s based on what users view in Salesforce. Your users can also easily rearrange, add, and remove cards to customize Mobile Home.
products:
  - Mobile App Mobile App Mobile App
  - Cross Cloud Cross Cloud Cross Cloud
release: "264"
---
# Enable Mobile Home for iOS and Android

Mobile Home is a set of configurable, dynamic cards that show personalized information for your users. When users open the Mobile Home page, they can see their reports, recent records, favorites, and more. Each card shows information that’s based on what users view in Salesforce. Your users can also easily rearrange, add, and remove cards to customize Mobile Home.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for the Salesforce mobile app available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup available in Salesforce Classic in: all editions except <strong>Database.com</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup available in Lightning Experience in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9619e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9619e65 ">To enable Mobile Home:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9619e65 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

Want to see Mobile Home in action? Watch the [![Watch Video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/resources-global/_corporate/images/play_btn.png)Mobile Home demo](https://salesforce.vidyard.com/watch/meRVJbeb7kYnnZoaXf9V2J) (3 minutes)

## Enable Mobile Home

Mobile Home is a standard navigation item that can be added to any Lightning app. From Setup, in the Quick Find box, enter App Manager, and then select **App Manager**. Click the arrow next to the Lightning app you want to modify and select **Edit**. Then click **Navigation Items**. Find Mobile Home in the left column and add it to the right column. We recommend adding it as the first tab so that users can see it when they open the app. To ensure Mobile Home is visible to users, check that the [Tab Setting](https://help.salesforce.com/s/articleView?id=platform.permissions_tab_settings_ref.htm&type=5&language=en_US) for Mobile Home is set to _Default On_.

As of February 28, 2022, users are able to instantly add the Mobile Home feature to their Lightning apps themselves. When a user navigates to the menu tab, they see a prompt to add Mobile Home to this Lightning App. Tapping on ‘Add to App’ adds Mobile Home as a navigation item on the tab bar. It can be reordered just like other areas in the app by tapping the Edit button on the current Lightning App.

This navigation item only appears in the Salesforce mobile app and not for desktop users.

Admins can disable user's access to Mobile Home enablement from Setup.

1. In the Quick Find, enter External Client Apps then select **External Client Apps Manager**.
2. Open Salesforce for iOS or Salesforce for Android.
3. Navigate to Custom Attributes and select **New**.
4. For Attribute key, enter ENABLE\_MOBILE\_HOME\_PROMPT.
5. For Attribute value, enter "FALSE" then select **Save**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/images/icon_example.png)

Example

![Enable Mobile Home in Lightning App Builder.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/salesforce_app/images/salesforce_app_enable_mobile_home.png)

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/images/icon_tip.png)

Tip For bests results, use Mobile Home with the 234.000 version of the Salesforce mobile app or later.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/images/icon_note.png)

Note If you haven’t enabled any Lightning apps for mobile, you can use the [Mobile Only navigation method](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_customize_nav_menu.htm&release=264.0.0&type=5 "Select the Lightning pages, Visualforce pages, Lightning components, and other productivity items you want to appear in the navigation menu and navigation bar of the Salesforce mobile app using the Mobile Only app.") instead.

Mobile Home is automatically configured for each of your users based on how they use Salesforce. Users can also add and remove cards to create a more personalized home page on mobile.

![View events and tasks in mobile home](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/salesforce_app/images/salesforce_app_home_1.png)

Available Cards to Use

These cards are available for Mobile Home.

- Pinned Report: Overview of the user’s chosen report.
- Recent: Recently viewed records or lists.
- My Calendar: The current day’s events from the user’s native mobile calendar app.
- Salesforce Events: Salesforce Events scheduled for the day.
- Tasks: Upcoming tasks assigned to the user.
- Favorites: Items that the user added to their Favorites.
- Pinned List: A list of frequently used records and objects.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/images/icon_note.png)

Note Events in the My Calendar card are private to the user and aren’t automatically imported into Salesforce.

![Report card in Mobile Home.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/salesforce_app/images/salesforce_app_home_report_card.png)

![Favorites card in Mobile Home.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/salesforce_app/images/salesforce_app_home_fav_card.png)

## Edit a Mobile Home Page

Users can customize their Mobile Home page’s cards to show only their essential data.

To edit the Mobile Home page, tap **Edit** to add, remove, and rearrange cards. From here, users can also change which report appears on the Pinned Report card or select specific calendars for the My Calendar card.

![Edit Mobile Home screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/salesforce_app/images/salesforce_app_home_edit.png)

## Upgrade from Mobile Home Beta

If you already use Mobile Home Beta, we recommend switching to the new generally available version. The new version uses standard navigation items as the official mechanism, which allows you to control who in your organization sees Mobile Home and to move it to any position in the menu. To upgrade, remove the Custom Attribute from your connected apps. From Setup, in the Quick Find box, enter External Client Apps, and then click **External Client Apps Manager**. Click the name of the connected app that you want to modify. Remove the **ENABLE\_MOBILE\_HOME** custom attribute in the Custom Attribute section. Then, use the enable steps at the beginning of this guide to use your apps with the upgraded version.

Differences from Beta to GA

 
| iOS | Android |
| --- | --- |
| Global Action bar removed | Favorites card added |
|   | My Calendar card added |
|   |   |