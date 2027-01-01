---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b0d43fa68d097e81321ca65608970fcfa43fe877f8c5928fda38e84ddf26d64
title: Create an App from the Einstein Discovery for Rebate Analytics Template (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/rebate_analytics_ed_create_share_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.rebate_analytics_ed_create_share_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56448506b8f0b5595b1affe3bf9c11b37ad919d9f33521b982e72f37946cac80
description: Create an app from the Einstein Discovery for Rebate Analytics template and share it with your users.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Create an App from the Einstein Discovery for Rebate Analytics Template (Beta)

Create an app from the Einstein Discovery for Rebate Analytics template and share it with your users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in <strong>Developer</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Manufacturing Cloud enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d30391e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30391e63 ">To create and manage the Einstein Discovery for Rebate Analytics app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30391e63 ">CRM Analytics Plus Admin permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)

Note This capability requires a Manufacturing Analytics Plus subscription.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)

Note To create the Einstein Discovery for Rebate Analytics app, ensure that at least 400 records are available in the dataset.

1. Navigate to CRM Analytics Studio.
2. Click **Create**, then select **App**.
3. Select **Einstein Discovery for Rebate Analytics**, then click **Continue**.
4. Take a quick look at the preview page, then click **Continue** to open the configuration wizard.
5. Analytics performs a compatibility check of your Salesforce org’s data. If it uncovers any issues, you see error messages with instructions about how to address them. Fix the issues, and try app creation again. If it completes the check successfully, click **Looks good, next**.
6. Select the fields that you want to add to your app. Select at least two fields with data that can improve the predictions.
7. Click **Looks good, next**.
8. Name your app, then click **Create**.
    
    View the status of the app creation on the next screen. The process takes a minute or two. After it’s complete, refresh the page to see your app.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)
    
    Note If you see an error saying the Analytics Integration User doesn’t have access to selected fields, edit [Salesforce field-level security](https://help.salesforce.com/s/articleView?id=platform.users_profiles_field_perms.htm&type=5&language=en_US).

Share the app with your users. You can share it only with users assigned the admin or user permission sets for Rebate Analytics.

- If it’s not open already, open your app. If you navigated away from CRM Analytics Studio, go back to it, select **All Items**, find your app, and click it.
- Click **Share**
- In the next screen, use the search field under **Invite others** to find users in your org.
- To define the selected user’s access, select **Viewer**, **Editor**, or **Manager**.
- Click **Add**, then save your changes.