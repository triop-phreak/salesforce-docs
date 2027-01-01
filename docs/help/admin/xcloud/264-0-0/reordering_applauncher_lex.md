---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3bfeb66f326e52abc60bf4fb62a70c05fa99eefca83c2bd6878286878b81b7d1
title: Reorder App Launcher Apps in Lightning Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/reordering_applauncher_lex.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.reordering_applauncher_lex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24c5dd203390e178567cc60731f8dc401ea5369150da6d04c4c1a2ad48324052
description: As a Salesforce admin, you can change the order in which apps appear in the Lightning Experience App Launcher. Users can then reorder their personal view of the App Launcher to their liking.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Reorder App Launcher Apps in Lightning Experience

As a Salesforce admin, you can change the order in which apps appear in the Lightning Experience App Launcher. Users can then reorder their personal view of the App Launcher to their liking.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d76590e82">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76590e82 ">To view apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76590e82 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76590e82 ">To manage apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76590e82 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter App Menu in the Quick Find box, then select **App Menu**.
2. From the list of app menu items, drag the apps to change their order. Changes take effect immediately.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/images/icon_note.png)
    
    Note To move the apps while using a screen reader, press the space bar to initiate the move, use the arrow keys to move the apps, and then press the space bar again to confirm the new location.
3. Optionally, click **Visible in App Launcher** or **Hidden in App Launcher** to show or hide individual apps from the App Launcher for all users in the org.

By default, all standard and custom apps are visible in the App Launcher. If you want to change the default behavior to hide all standard and custom apps, contact Salesforce Customer Support.

All apps installed in the org appear on the app menu items list. However, the apps that users see in their app menu and App Launcher vary depending on each app’s visibility settings and the user’s permissions. Users see only the apps that they are authorized to see according to their profile or permission sets.

Your users can reorder apps in their App Launcher, and their sort order overrides the order that you set here.

#### See Also

- [App Launcher](https://help.salesforce.com/s/articleView?id=xcloud.identity_app_launcher.htm&release=264.0.0&type=5 "The App Launcher is how users switch between apps. It displays tiles that link to a user’s available Salesforce, connected (third-party), and on-premises apps. You can determine which apps are available to which users and the order in which the apps appear. You can also make the App Launcher the default landing page when users first open Salesforce.")