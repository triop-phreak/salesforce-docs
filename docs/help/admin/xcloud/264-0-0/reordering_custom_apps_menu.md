---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 423b45b2ae57d78025d4854c81fdfefed550aaa8857d1e810bce508ad5450c2b
title: Reorder the App Menu and App Launcher in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/reordering_custom_apps_menu.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.reordering_custom_apps_menu.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf3dc8a52ef24c8fc1d781d8e2790a22a3ab486425589b677ed874ac4cbba35e
description: You can change the order in which apps appear in the app menu and App Launcher. The app menu is a dropdown in the upper-right corner of every page in Salesforce Classic. If enabled, the App Launcher is listed in the dropdown menu.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Reorder the App Menu and App Launcher in Salesforce Classic

You can change the order in which apps appear in the app menu and App Launcher. The app menu is a dropdown in the upper-right corner of every page in Salesforce Classic. If enabled, the App Launcher is listed in the dropdown menu.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10213e82">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10213e82 ">To view apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10213e82 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10213e82 ">To manage apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10213e82 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Apps in the App Launcher appear as large tiles and link to Salesforce standard apps, custom apps, and connected apps. The App Launcher displays a user’s available Salesforce apps and the connected apps that a Salesforce admin installs for the org.

1. From Setup, enter App Menu in the Quick Find box, then select **App Menu**.
2. From the list of app menu items, drag the apps to change their order. Changes take effect immediately.
3. Optionally, click **Visible in App Launcher** or **Hidden in App Launcher** to show or hide individual apps from the App Launcher for all users in the org.

The app menu lists all apps installed in the org. However, the apps that users see in their App Launcher vary. You control each app’s visibility settings and users’ permissions.

Follow these steps to set the initial ordering of apps on the app menu. If your users reorder apps in their App Launcher, their sort order overrides yours. Also, after a user reorders the apps, the Salesforce Classic app menu displays the apps in the user’s preferred order.

#### See Also

- [Create Custom Apps for Salesforce Classic](https://help.salesforce.com/s/articleView?id=platform.apps_classic_create.htm&type=5&language=en_US)
- [Build Your Own Salesforce App](https://help.salesforce.com/s/articleView?id=platform.apps_overview.htm&type=5&language=en_US)
- [App Launcher](https://help.salesforce.com/s/articleView?id=xcloud.identity_app_launcher.htm&release=264.0.0&type=5 "The App Launcher is how users switch between apps. It displays tiles that link to a user’s available Salesforce, connected (third-party), and on-premises apps. You can determine which apps are available to which users and the order in which the apps appear. You can also make the App Launcher the default landing page when users first open Salesforce.")
- [Access Other Salesforce Apps](https://help.salesforce.com/s/articleView?id=xcloud.basics_opening_an_app_parent.htm&type=5&language=en_US)