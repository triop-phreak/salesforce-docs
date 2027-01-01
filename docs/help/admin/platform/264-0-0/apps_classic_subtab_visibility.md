---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45789fb203db98ce09c04a86dc1a58194541330716de47a184e1ccfe2eca3774
title: Control Subtab App Visibility in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/apps_classic_subtab_visibility.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.apps_classic_subtab_visibility.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 905b7ce6092333447ccf682ee1dd3126cbff802664b2190ec1b312adfc9e3cad
description: After you configure subtab apps, you can specify which users can see specific tabs on the profile page.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Control Subtab App Visibility in Salesforce Classic

After you configure subtab apps, you can specify which users can see specific tabs on the profile page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d200251e82">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d200251e82 ">To view apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d200251e82 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d200251e82 ">To manage apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d200251e82 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

To control the visibility of tabs within a subtab app:

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Do one of the following:
    
    - Original profile user interface—Click **Edit** next to the profile you want to modify and scroll to the Tab Settings section.
    - Enhanced profile user interface—Click the profile you want to modify and click **Object Settings**. Click the object you want to modify and click **Edit**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)
    
    Note Some profiles, including Chatter External and Chatter Free users, don’t have the permissions to view subtab apps.
3. Change the tab settings.
    
    End users can’t customize the display of subtab apps. Administrators can hide tabs within subtab apps using the Tab Hidden option in Tab Settings. Users can see tabs set to Default Off and Default On.
4. (Original profile user interface only) To reset users’ tab customizations to the tab visibility settings that you specify, select **Overwrite users’ personal tab customizations**.
5. Click **Save**.

#### See Also

- [Subtab Apps in Salesforce Classic](https://help.salesforce.com/s/articleView?id=platform.apps_classic_subtab_overview.htm&release=264.0.0&type=5 "An app is a group of tabs that work as a unit to provide application functionality. Similarly, a subtab app is a collection of tabs that appears on the Chatter profile page. A subtab app can include both default and custom tabs.")
- [Manage Subtab Apps in Salesforce Classic](https://help.salesforce.com/s/articleView?id=platform.apps_classic_subtab_manage.htm&release=264.0.0&type=5 "You can view and customize the subtab apps on users’ profile pages.")