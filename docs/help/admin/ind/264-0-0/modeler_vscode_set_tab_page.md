---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f8038f515b9c85410a7a1800a7e6caec06c269d8246b8a3c7585e350071c01e9
title: Set Up a Tab Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_set_tab_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_set_tab_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b00b6f00a772830f79af17d85a97504ada60957fedb74c68bc9b6e3b541342e0
description: Admins or sales reps can quickly search for and open the Display page in the org through App Launcher when you create a custom tab for Display.
products:
  - Consumer Goods
release: "264"
---
# Set Up a Tab Page

Admins or sales reps can quickly search for and open the Display page in the org through App Launcher when you create a custom tab for Display.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Enterprise</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d57585e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57585e63 ">To add a tab page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57585e63 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Tabs, and then select **Tabs**.
2. In Custom Tabs, click **New**.
3. In Object, select **Display**.
4. Select a tab style and provide a short description.
5. Click **Next**.
6. Choose the user profiles that you want the new custom tab to be available for.
    1. Select the **Apply a different tab visibility for each profile** option.
    2. Set the tab visibility for CGCloud\_User\_Profile (Sales Rep) and System Administrator (Admin) profiles to **Default On**.
    3. Select **Default Off** for all other profiles.
7. Select the apps that you want to include the tab in.
8. Save your changes.
9. From the App Launcher, find and select **Displays**.
    
    The **Displays** tab opens in the app. If the **Display** option doesn’t show, log in to the app again and retry.