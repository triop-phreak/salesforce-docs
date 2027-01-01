---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f5ea7435aa6047432c79a5bf07abd0daf327c332940990076114e2561711d77
title: Enable Offline Access and Offline Edit for the Salesforce Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforce_app_enable_offline_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_enable_offline_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b94b97e373f6209106442a941f73e87d463e974263bc10ec61910dd87bf38e33
description: "With just a few clicks, you can protect your Salesforce mobile app users against the vagaries of mobile connectivity. You can enable two levels of offline access: caching frequently accessed records, so users can view data while offline, and Offline Edit, so users can create, edit, and delete records while offline. Offline access is available in Salesforce for Android and iOS only."
products:
  - Mobile App Mobile App Mobile App
  - Cross Cloud Cross Cloud Cross Cloud
release: "264"
---
# Enable Offline Access and Offline Edit for the Salesforce Mobile App

With just a few clicks, you can protect your Salesforce mobile app users against the vagaries of mobile connectivity. You can enable two levels of offline access: caching frequently accessed records, so users can view data while offline, and Offline Edit, so users can create, edit, and delete records while offline. Offline access is available in Salesforce for Android and iOS only.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for the Salesforce mobile app available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup available in Salesforce Classic in: all editions except <strong>Database.com</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup available in Lightning Experience in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d4534e91">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4534e91 ">To view Salesforce mobile app settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4534e91 ">
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4534e91 ">To modify Salesforce mobile app settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4534e91 ">
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Offline in the Quick Find box, then select **Salesforce Offline**.
2. To allow viewing data while offline, select Enable caching in Salesforce for Android and iOS.
    
    This option is automatically enabled the first time someone in your org installs either Salesforce for Android or Salesforce for iOS.
3. To allow updating records while offline, select Enable offline create, edit, and delete in Salesforce for Android and iOS.
    
    This option isn’t available if caching in the Salesforce mobile app is disabled.
4. Click **Save**.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/images/icon_tip.png)

Tip We strongly recommend leaving Enable caching in Salesforce for Android and iOS enabled. In addition to making cached data available offline, this setting also enables faster viewing of previously accessed records and better overall performance. If you disable caching, Salesforce for Android and Salesforce for iOS store only the minimum data required to maintain a session. This can impact performance because the app has to refresh record details and feed items every time they’re viewed.