---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9bb34731b09ed377b7cb2b6d98a2a0d72810a9a4a9eab22d368fe499992423a2
title: Set Up Private Distribution for Android
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_distribution_delegated_private_android.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_distribution_delegated_private_android.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b1e0f607a965764fb8b4a82e4686fe62ad656033716f024db3a1463605e07a4
description: Get your branded app ready for distribution on the private Google Play store.
products:
  - Mobile App
  - Cross Cloud
release: "264"
---
# Set Up Private Distribution for Android

Get your branded app ready for distribution on the private Google Play store.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: production only (not sandbox)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4859e68">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4859e68 ">To create and modify a Mobile Publisher project:</td>
          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4859e68 ">Manage mySalesforce Apps</td>
        </tr>
      </tbody>
    </table>

Mobile Publisher needs certain information from your Google Play Developer account to distribute your branded app.

- If you don’t have a Google Play Developer account, click [here](https://play.google.com/apps/publish/signup/) to sign up.
- Always use a G-Suite with your organization domain. Access to the app is available only to users who are part of that G-Suite organization. For example, if your organization’s name is AYZ Inc., use a G-Suite with the same domain and app users who are part of the organization.
- There’s no beta app provided for Android private distribution. If you don’t use G-Suite and Google for work, refer to [Distribute Private apps](https://support.google.com/work/android/answer/9495634?hl=en).

1. **[Mobile Publisher Best Practices for App Content Declarations](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_gather_private_android_app_content.htm&release=264.0.0&type=5)**  
    After you create a placeholder app, you complete Google Play’s required App Content declarations to publish your Android app. When you publish a Mobile Publisher Android app, follow best practices specific to Mobile Publisher for the Privacy policy, App access, Data safety, and Financial features declarations.
2. **[Grant Permission to Distribute Your Branded App](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_gather_private_android_grant_perm.htm&release=264.0.0&type=5)**  
    Grant Salesforce permission to distribute your branded app.
3. **[Create Service Account User and Find Your Google Play Developer ID](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_gather_private_android_dev_ser_key.htm&release=264.0.0&type=5)**  
    To manage the distribution your branded app with your developer account, Mobile Publisher needs your Service Account User and Google Play Developer ID info.
4. **[Register Your Firebase App to Enable Mobile Publisher Android Push Notifications](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_gather_android_push_private.htm&release=264.0.0&type=5)**  
    To set up push notifications for your Android app, provide Mobile Publisher with information from a Google Firebase project associated with your app. To get the required information, register your Android app and generate a private key. Then, submit the information to your app’s Setup for Mobile Publisher project.
5. **[Find Your Managed Google Play Organization Info](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_gather_android_play_org.htm&release=264.0.0&type=5)**  
    To distribute your branded app, Mobile Publisher needs your Managed Google Play Organization info.
6. **[Enter Your Information into Your Mobile Publisher Project for Android](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_distribution_delegated_private_android_enter.htm&release=264.0.0&type=5)**  
    Now that we have all the information we need, we can go back to the Mobile Publisher and fill out the necessary fields.