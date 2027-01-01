---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7c6c242aca06e774968f0840a9dd5ec478a9c8de72a82e8744513883f9e4ba4
title: Grant Permission to Distribute Your Branded App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_exp_gather_android_grant_perm_a.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_exp_gather_android_grant_perm_a.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b87ccdb3607f7f39c2cf5781b8ae0a2adf9eec064f33bfa00d570f2bdeaf1bf8
description: Grant Salesforce permission to distribute your branded app.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Grant Permission to Distribute Your Branded App

Grant Salesforce permission to distribute your branded app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: Lightning Experience</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: production only (not sandbox)</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22670e87">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22670e87 ">To create and modify a Mobile Publisher project:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22670e87 ">Manage mySalesforce Apps</td>

          </tr>
        </tbody>
      </table>

Complete these steps after logging into the Google Play Console with your Google Play Developer account.

First, invite the Salesforce Developer ID.

1. Navigate to **Users and Permissions** and click **Invite New Users**.
2. Enter the Salesforce Developer email that you copied from your clipboard and don’t set an expiration date.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png)
    
    Note Salesforce provides the Salesforce Developer email address when you select an app distribution type. To view the email address, in Salesforce, go to **Setup** | **Mobile Publisher** and open your Android draft. In the App Distribution section, click the **Choose App Distribution Type** link. Select **Public** or **Private** (you can change this selection before you submit the draft) and click **Next**. The App Distribution dialog shows the email address beside the Copy button.
3. Under **App Permissions**, click **Add App** and select the placeholder app you created earlier, then click **Apply**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png)
    
    Note For **private distribution**, your app is distributed through Managed Google Play rather than the public Play Store, so you won't have a placeholder app to select here. Skip this step and proceed directly to step 4 to select permissions and invite the user at the account level.
4. In the window, select these permissions:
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

## Invite the Salesforce Service Account

1. Navigate to **Users and Permissions** and click **Invite New Users**.
2. Enter the **Service Account User** you created from [Find Your Google Play Developer and Service Account Key Info](https://help.salesforce.com/articleView?id=xcloud.branded_apps_gather_android_dev_ser_key.htm&type=5&language=en_US) and don't set an expiration date.
3. Under **App Permissions**, click **Add App** and select the placeholder app you created earlier, then click **Apply**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png)
    
    Note For **private distribution**, your app is distributed through Managed Google Play rather than the public Play Store, so you won't have a placeholder app to select here. Skip this step and proceed directly to step 4 to select permissions and invite the service account at the account level.
4. In the window, select these permissions:
    
    - View app information (read-only)
    - View financial data
    - Manage orders and subscriptions
    - Edit and delete draft apps
    - Release to production, exclude devices, and use Play App Signing
    - Release apps to testing tracks
    - Manage testing tracks and edit tester lists
    - Manage store presence
    - Reply to reviews
5. Click **Invite User**.