---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4010a08bf1e5a73ace9437fccc333173d6ceb24d3b1c29575dce767213cd65c3
title: Enable Preference Manager Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/enable_preference_center.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.enable_preference_center.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0050dfe761df6e2607ac1f7cb8d4428a97f45627bacc4350c9293f50ed67edd
description: To give new users access to Preference Manager in the App Launcher, enable Preference Manager permissions. You can assign Preference Manager permissions from Profiles or Permission Sets in Setup.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Enable Preference Manager Permissions

To give new users access to Preference Manager in the App Launcher, enable Preference Manager permissions. You can assign Preference Manager permissions from Profiles or Permission Sets in Setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic in <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14366e46">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14366e46 ">To use Preference Manager:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14366e46 ">ManagePreferenceManager</td>
          </tr>
        </tbody>
      </table>

When you enable Preference Manager, you gain access to the Preference Manager dashboard. From the dashboard, you can navigate to the Consent Templates, Preference Forms, and Access Tokens features. You can also publish, unpublish, edit, delete, and create multiple versions of your forms. And you can quickly gather information on which forms are published, when they were last edited, who modified them, and more.

To enable the Preference Manager app in your Privacy Center configuration:

1. From Setup, click any Profile or Permission Set.
2. Under System Permissions, look for Manage Preference Manager. If you don’t see the permission, contact your account representative to enable the Privacy Center license.
    
    ![Image of Preference Center permission in Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/data_protection_and_privacy/images/pref_manager_permission.png)
3. Click **Edit**.
4. Select **Manage Preference Manager**, and save your changes.

To assign Permission Sets to users, add an assignment from Manage Assignments.