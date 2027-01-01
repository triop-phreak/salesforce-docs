---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d0aaf62a53f9ae794d8f9579f1cf329c1217ec12a15a7811ba8642a33d4ef95
title: Create and Share an App from the Analytics for Communications - Consumer Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_template_comms_cons_create_share_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_template_comms_cons_create_share_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ee51430c0f14843d634ac460f7ac01d24a94bbd4b502e8e82c6613acde5c2b2
description: Create an app from the Analytics for Communications - Consumer template, and share it with your users.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Create and Share an App from the Analytics for Communications - Consumer Template

Create an app from the Analytics for Communications - Consumer template, and share it with your users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong> Edition and for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26685e44">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26685e44 ">To create and manage the Analytics for Communications - Consumer app:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26685e44 ">CRM Analytics Plus Admin permission set</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26685e44 ">To use the Analytics for Communications - Consumer app:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26685e44 ">CRM Analytics Plus User permission set</td>
          </tr>
        </tbody>
      </table>

1. Navigate to **CRM Analytics Studio**.
2. Click **Create**, then select **App**.
3. Select **Analytics for Communications - Consumer**, then click **Continue**.
4. Take a quick look at the preview page, then click **Continue** to open the configuration wizard.
5. To create an app or use settings from an existing app, make a selection, and click **Continue**.
6. Analytics performs a compatibility check of your Salesforce org’s data. If it uncovers any issues, you see error messages with instructions on how to address them. Fix the issues, and try app creation again. If Analytics completes the check successfully, click **Looks good, next**.
7. The next page of the wizard asks you to select the dataset that has the payment and usage data.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note If you select an incorrect dataset and proceed with the app creation, you don’t see any payment and usage-related metrics in your dashboards.
8. Click **Looks good, next**.
9. Name your app, then click **Create**.

View the status of the app creation on the next screen. The process takes a minute or two. After it’s complete, refresh the page to see your app.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note If you see an error saying that the Analytics Integration User doesn’t have access to selected fields, edit [Salesforce field-level security](https://help.salesforce.com/s/articleView?id=platform.users_profiles_field_perms.htm&type=5&language=en_US).

Share the app with your users. You can share it only with users assigned the admin or user permission sets for Analytics for Communications - Consumer.

1. If it’s not open already, open your app. If you navigated away from CRM Analytics Studio, go back to it, select **All Items**, find your app, and click it.
2. Click ![Share Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/retail_share_icon.png)
3. In the next screen, use the search field under **Invite others** to find users in your org.
4. To define the selected user’s access, select **Viewer**, **Editor**, or **Manager**.
5. Click **Add**, then save your changes.