---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e35b5ce4fe573095d5bde0e7c6fa91ba384c622622c54e879988e72c41efbe5b
title: Customize the Mobile Only Navigation Menu in the Salesforce Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforce_app_customize_nav_menu.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_customize_nav_menu.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b49c21406e3300ad2b78946aea7c90e86e0492a6e83fec723ec2ec36a7b5ede7
description: Select the Lightning pages, Visualforce pages, Lightning components, and other productivity items you want to appear in the navigation menu and navigation bar of the Salesforce mobile app using the Mobile Only app.
products:
  - Mobile App Mobile App Mobile App
  - Cross Cloud Cross Cloud Cross Cloud
release: "264"
---
# Customize the Mobile Only Navigation Menu in the Salesforce Mobile App

Select the Lightning pages, Visualforce pages, Lightning components, and other productivity items you want to appear in the navigation menu and navigation bar of the Salesforce mobile app using the Mobile Only app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for the Salesforce mobile app available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup available in Salesforce Classic in: all editions except <strong>Database.com</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup available in Lightning Experience in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/images/icon_warning.png)

Warning Mobile Only is now considered a legacy feature. You can still use it, but we highly recommended using the Lightning App Navigation method instead. For more information about how to make the switch, go to [Customize a Lightning App Navigation Menu in the Salesforce Mobile App](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_customize_lex_app.htm&type=5&language=en_US).

## About the Mobile Only App

The Mobile Only app is a navigation experience for the Salesforce mobile app. Admins customize the navigation menu for Mobile Only in Setup. Users see the navigation items when they tap **Menu** in the navigation bar. The first four items also appear in the navigation bar at the bottom of the screen.

![The Mobile Only navigation menu in the new Salesforce mobile app](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/salesforce_app/images/mobile_only_menu_224.png)

Users can keep using the Mobile Only app, or they can switch to a Lightning app using the App Launcher. To learn how to customize the navigation menu for a Lightning app, see [Customize a Lightning App Navigation Menu in the Salesforce Mobile App](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_customize_lex_app.htm&release=264.0.0&type=5 "Users who have permission to edit the desktop navigation bar in a Lightning app can also reorder items in the navigation menu for that app in the Salesforce mobile app.").

If users want to access the default Mobile Only navigation items again, they can switch back to Mobile Only via the mobile App Launcher.

![The Mobile Only app is available in the mobile App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/salesforce_app/images/mobile_app_launcher.png)

## Disable the Mobile Only App

The Mobile Only app helps users transition to the new Salesforce mobile app. However, it might not make sense for your org if you’ve previously made Lightning apps available on mobile. You can disable the Mobile Only app by adding an external client app custom attribute.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/images/icon_warning.png)

Warning Don’t disable the Mobile Only app unless you’ve made a Lightning app available on mobile.

To disable the Mobile Only app, go to Setup. In the Quick Find box, enter External Client Apps, select **External Client Apps Manager**, and click the name of the connected app that you want to modify. In the Custom Attributes section on the connected app page, click **New**. Enter HIDE\_MOBILE\_ONLY\_APP for the attribute key and “true” for the attribute value.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/images/icon_note.png)

Note Remember to wrap the attribute value in quotation marks.

The Mobile Only app is disabled when the user force quits the Salesforce mobile app or logs in to a new session. On the next launch, the user sees the default Lightning app. On all subsequent launches, the user sees the most recent Lightning app that the user accessed on mobile.

## Customize Navigation Items

You can include Visualforce pages, Lightning pages, and Lightning components. Make sure you’ve created tabs for those items first. To create a tab, from Setup, enter Tabs in the Quick Find box, and select **Tabs**.

To customize navigation items, in the Quick Find box, enter Navigation, and select **Salesforce Navigation**. After you save your changes, refresh the Salesforce mobile app to see the changes.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/images/icon_tip.png)

Tip When organizing the menu items, put the items that users use most at the top.

Depending on your organization’s settings, the menu can contain:

 
| Menu Item | Description |
| --- | --- |
| Approval Requests | Displays a list of the user’s pending approvals. Users can tap an approval item and approve or reject it from within Salesforce. Available in Salesforce for iOS. |
| Canvas apps | Appears for organizations that have enabled a canvas app to appear in the navigation menu. |
| Chatter | The user’s main feed. Appears for organizations that have Chatter enabled. |
| Dashboards | Availability depends on edition and user permissions. If you don’t add this item to the navigation menu, dashboards and the Dashboards item are automatically included in the set of Smart Search Items. |
| Events | Lists events owned by the user, that the user created for him- or herself, and that the user or a user’s groups are invited to. If you don’t add this item to the navigation menu, events and the Events item are automatically included in the set of Smart Search Items. |
| Forecasts | Displays the Forecasts app, a helpful tool for every member of a sales team to track forecast data and monitor progress towards quota. Available in Salesforce for iOS. Your org must have Forecasting enabled. |
| Groups | Appears for organizations that have Chatter enabled. If you don’t add this item to the navigation menu, groups and the Groups item are automatically included in the set of Smart Search Items. |
| Lightning component tabs | Only custom Lightning components that have a Lightning component tab associated with them can appear in the navigation menu. |
| Lightning pages | Custom app pages. |
| News | Displays the News app, a one-stop place for news and other insights about the user’s accounts, contacts, leads, and opportunities. |
| Notes | Displays the Notes app. If you don’t add this item to the navigation menu, notes and the Notes item are automatically included in the set of Smart Search Items. |
| People | Appears for organizations that have Chatter enabled. If you don’t add this item to the navigation menu, profiles, and the People item are automatically included in the set of Smart Search Items. |
| Reports | Availability depends on edition and user permissions. If you don’t add this item to the navigation menu, reports and the Reports item are automatically included in the set of Smart Search Items. |
| Smart Search Items | Puts a list of recently accessed items in the navigation menu. Anything you put below the Smart Search Items element appears below those recent items. If Smart Search Items is one of the first four items in the navigation menu, some recent items also appear in the navigation bar at the bottom of the screen. |
| Tasks | Lists of a user’s open and closed tasks and tasks that have been delegated. If you don’t add this item to the navigation menu, tasks and the Tasks item are automatically included in the set of Smart Search Items. |
| Today | An app that helps users plan for and manage their day by integrating mobile calendar events with associated Salesforce tasks, accounts, and contacts. The app also allows users to instantly join conference calls, quickly log notes about events, and more. |
| Visualforce page tabs | Only Visualforce pages with the Available for Lightning Experience, Experience Builder sites, and the mobile app checkbox selected are displayed in the Salesforce mobile app. |

## Things to Keep in Mind

- You can’t set different menu configurations for different types of users.
- Anything represented by a tab in Salesforce—such as standard and custom objects, Visualforce pages, the Chatter feed, People, or Groups—is visible for a user in the Salesforce mobile app menu, based on the user’s profile settings. For example, if a user is assigned to a profile that has the Groups tab set to Tab Hidden, the user doesn’t see the Groups menu item in the Salesforce mobile app navigation menu, even though an admin has included it in the menu.
- The navigation menu in an Experience Builder site isn’t controlled via the Navigation Menu settings page. Instead, the tabs that are specified in Tabs & Pages in the site’s administration settings determine the contents of the site’s navigation menu.
- If your users don’t yet have a history of recent objects, they see these default objects in the Recent section initially: accounts, cases, contacts, leads, and opportunities. It can take up to 15 days for objects they work with to appear in the Recent section. To make objects appear under Recent sooner, they can pin them from the search results screen in the full Salesforce site.

- **[Lightning Apps by Default](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_customize_default_lightning.htm&release=264.0.0&type=5)**  
    Starting in Winter ‘22, the Salesforce mobile app defaults to a phone-activated Lightning app if it’s available to the user. Previously, all users had Mobile Only app navigation, but they could switch to a different Lightning app by using the App Launcher from the Menu tab. The Salesforce mobile app now selects the first available Lightning app by default—instead of Mobile Only—resulting in a change in the navigation bar at the bottom of the page. Users who don't have access to any phone-activated Lightnings apps default to Mobile Only.