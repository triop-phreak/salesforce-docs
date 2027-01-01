---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 62d9d1d9b0938f93bc87d89164c8bfd27e07564cee982e2daf506876c7500417
title: Manage Subtab Apps in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/apps_classic_subtab_manage.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.apps_classic_subtab_manage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8aeb9d876fe4671638ff2924e77e1485d3ed51d29be616df39cd0a1fd12bef86
description: You can view and customize the subtab apps on users’ profile pages.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Manage Subtab Apps in Salesforce Classic

You can view and customize the subtab apps on users’ profile pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d90545e80">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d90545e80 ">To view apps:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90545e80 ">View Setup and Configuration</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d90545e80 ">To manage apps:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90545e80 ">Modify All Data</td>

        </tr>
      </tbody>
    </table>

From Setup, in the Quick Find box, enter Apps, and then select **Apps** to show your org’s subtab apps.

You can do the following:

- To view details for a subtab app, click the name in the **Subtab Apps** section. This section displays the subtab app properties, such as which tabs are part of the app, including any tabs that aren’t yet deployed. To view details, click custom tabs in the Included Tabs list.
- To change the properties of a subtab app, click **Edit** to choose the tabs to include in the subtab app, change their display order, and set the Default Landing Tab.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)
    
    Note Administrators can change permission sets or profile settings to limit users’ access to each tab. This way, administrators can make specific tabs available to some users but not to others.

#### See Also

- [Subtab Apps in Salesforce Classic](https://help.salesforce.com/s/articleView?id=platform.apps_classic_subtab_overview.htm&release=264.0.0&type=5 "An app is a group of tabs that work as a unit to provide application functionality. Similarly, a subtab app is a collection of tabs that appears on the Chatter profile page. A subtab app can include both default and custom tabs.")
- [Control Subtab App Visibility in Salesforce Classic](https://help.salesforce.com/s/articleView?id=platform.apps_classic_subtab_visibility.htm&release=264.0.0&type=5 "After you configure subtab apps, you can specify which users can see specific tabs on the profile page.")