---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 88c4411727555cae6ad5a9c19dfe094b41e23798534e2876c5d57ba061f82782
title: Grant Permission to Distribute Your Branded App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_gather_private_android_grant_perm.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_gather_private_android_grant_perm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5bc97b14ce4a19f34c387260da8497168b1047598c4d5c2f2f72eb1402d990a9
description: Grant Salesforce permission to distribute your branded app.
products:
  - Mobile App
  - Cross Cloud
release: "264"
---
# Grant Permission to Distribute Your Branded App

Grant Salesforce permission to distribute your branded app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: production only (not sandbox)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12129e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12129e64 ">To create and modify a Mobile Publisher project:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12129e64 ">Manage mySalesforce Apps</td>
          </tr>
        </tbody>
      </table>

Complete these steps after logging into the Google Play Console with your Google Play Developer account.

Invite the Salesforce Developer ID

1. Navigate to **Users and Permissions** and click **Invite New Users**.
2. Enter the Salesforce Developer Email you copied from your clipboard and don’t set an expiration date.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-mysalesforce-264-0-0-production-enus/2a1b288f-09b6-4e52-b505-b39124aa3d91/images/icon_note.png)
    
    Note Salesforce provides the Salesforce Developer Email address when you select an app distribution type. To view the email address, in Salesforce, go to **Setup** | **Mobile Publisher** and open your Android draft. In the App Distribution section, click the **Choose App Distribution Type** link. Select **Public** or **Private** (you can change this selection before you submit the draft) and click **Next**. The App Distribution dialog displays the email address beside the Copy button.
3. Under **App Permissions**, click **Add App** and select the placeholder app you created earlier, then click **Apply**.
4. In the pop-up window, select the following permissions:
    1. View app information (read-only)
    2. View financial data
    3. Manage orders and subscriptions
    4. Edit and delete draft apps
    5. Release to production, exclude devices, and use Play App Signing
    6. Release apps to testing tracks
    7. Manage testing tracks and edit tester lists
    8. Manage store presence
    9. Reply to reviews
5. Click **Invite User**.