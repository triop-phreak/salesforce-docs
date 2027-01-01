---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f00248503f24b6ad903513ac3462b501fef8b649460404a718ee73c6961127e3
title: Set Up Distribution for Android
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_exp_distribution_android.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_exp_distribution_android.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b9ceda7de6ba7106757513ee542407e579373bf49f74d5378c728671bb32aaff
description: Prepare your branded app for distribution on Google Play. You can distribute the app either publicly on the public Google Play Store or privately through Managed Google Play to users within your organization.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Set Up Distribution for Android

Prepare your branded app for distribution on Google Play. You can distribute the app either publicly on the public Google Play Store or privately through Managed Google Play to users within your organization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: Lightning Experience</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: production only (not sandbox)</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10786e85">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10786e85 ">To create and modify a Mobile Publisher project:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10786e85 ">Manage mySalesforce Apps</td>

        </tr>
      </tbody>
    </table>

Mobile Publisher needs certain pieces of information from your Google Play Developer account to distribute your branded app.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png)

Note If you haven't signed up for a Google Play Developer account, click [here](https://play.google.com/apps/publish/signup/) to sign up.

Most Android setup steps are the same for public and private distribution. The differences are:

- For public distribution, you first select your distribution type in Mobile Publisher and create a placeholder app in the Google Play Console. For private distribution, skip the first four steps (select Distribution Type for Your Android App, Create a Placeholder App for Public Distribution, Mobile Publisher Best Practices for App Content Declarations, and Update Test User Credentials). Your app is distributed through Managed Google Play, so you don't need a public placeholder.
- For private distribution only, you must provide your Managed Google Play Organization information so that Salesforce can restrict the app to your organization's users.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_important.png)

Important For private distribution, always use a G-Suite with your organization domain. Access to the app is available only to users who are part of that G-Suite organization. For example, if your organization's name is Acme Inc., use a G-Suite with the same domain and app users who are part of the organization.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png)

Note There's no beta app provided for Android private distribution. If you don't use G-Suite and Google for work, refer to [Distribute Private apps](https://support.google.com/work/android/answer/9495634?hl=en).

Complete the following steps in order, noting which steps apply to your distribution type.

## Public Distribution Steps

1. **[Choose Distribution Type](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_gather_android_choose_distribution_type.htm&type=5&language=en_US)**
    
    Start the public distribution process by selecting your distribution type.
2. **[Create a Placeholder App](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_gather_android_empty_app.htm&type=5&language=en_US)**
    
    Create a placeholder app in your new Google Play Console account.
3. **[Mobile Publisher Best Practices for App Content Declarations](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_gather_android_app_content.htm&language=en_US&type=5)**
    
    After you create a placeholder app, you complete Google Play's required App Content declarations to publish your Android app. When you publish a Mobile Publisher Android app, follow best practices specific to Mobile Publisher for the Privacy policy, App access, Data safety, and Financial features declarations.
4. **[Update Test User Credentials](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_android_user_cred.htm&language=en_US&type=5)**
    
    Google reviews apps by logging in as a user to check the functionality. Update the test user credentials in your Google Play Console account to avoid any app rejections.
5. **[Create Service Account User and Find Your Google Play Developer ID](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_gather_android_dev_ser_key.htm&language=en_US&type=5)**
    
    To manage the distribution of your branded app with your developer account, Mobile Publisher needs your Service Account User and Google Play Developer ID info.
6. **[Grant Permission to Distribute Your Branded App](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_gather_android_grant_perm.htm&language=en_US&type=5)**
    
    Grant Salesforce permission to distribute your branded app.
7. **[Register Your Firebase App to Enable Mobile Publisher Android Push Notifications](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_gather_android_push.htm&language=en_US&type=5)**
    
    To set up push notifications for your Android app, provide Mobile Publisher with information from a Google Firebase project associated with your app. To get the required information, register your Android app and generate a private key. Then, submit the information to your app's Setup for Mobile Publisher project.
8. **[Enter Your Information into Your Mobile Publisher Project for Android](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_distribution_delegated_public_android_enter.htm&language=en_US&type=5)**
    
    Now that we have all the information we need, we can go back to the Mobile Publisher and fill out the necessary fields.

## Private Distribution Steps

1. **[Mobile Publisher Best Practices for App Content Declarations](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_gather_android_app_content.htm&language=en_US&type=5)**
    
    After you create a placeholder app, you complete Google Play's required App Content declarations to publish your Android app. When you publish a Mobile Publisher Android app, follow best practices specific to Mobile Publisher for the Privacy policy, App access, Data safety, and Financial features declarations.
2. **[Grant Permission to Distribute Your Branded App](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_gather_android_grant_perm_a.htm&language=en_US&type=5)**
    
    Grant Salesforce permission to distribute your branded app.
3. **[Create Service Account User and Find Your Google Play Developer ID](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_gather_android_dev_ser_key_a.htm&language=en_US&type=5)**
    
    To manage the distribution of your branded app with your developer account, Mobile Publisher needs your Service Account User and Google Play Developer ID info.
4. **[Register Your Firebase App to Enable Mobile Publisher Android Push Notifications](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_gather_android_push_a.htm&language=en_US&type=5)**
    
    To set up push notifications for your Android app, provide Mobile Publisher with information from a Google Firebase project associated with your app. To get the required information, register your Android app and generate a private key. Then, submit the information to your app's Setup for Mobile Publisher project.
5. **[Find Your Managed Google Play Organization Info](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_gather_android_play_org.htm&language=en_US&type=5)**
    
    To distribute your branded app, Mobile Publisher needs your Managed Google Play Organization info.
6. **[Enter Your Information into Your Mobile Publisher Project for Android](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_distribution_delegated_public_android_enter.htm&language=en_US&type=5)**
    
    Now that we have all the information we need, we can go back to the Mobile Publisher and fill out the necessary fields.

- **[Choose Distribution Type for Your Android App](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_exp_gather_android_choose_distribution_type.htm&release=264.0.0&type=5)**  
    Start the distribution process by selecting your distribution type. This step applies to public distribution only.
- **[Create a Placeholder App for Public Distribution](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_exp_gather_android_empty_app.htm&release=264.0.0&type=5)**  
    Create a placeholder app in your Google Play Console account. This step applies to public distribution only.
- **[Update Test User Credentials](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_exp_android_user_cred.htm&release=264.0.0&type=5)**  
    Google reviews apps by logging in as a user to check the functionality. Update the test user credentials in your Google Play Console account to avoid any app rejections. This step applies to public distribution only.
- **[Mobile Publisher Best Practices for App Content Declarations](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_exp_gather_android_app_content.htm&release=264.0.0&type=5)**  
    After you create a placeholder app, you complete Google Play’s required App Content declarations to publish your Android app. When you publish a Mobile Publisher Android app, follow best practices specific to Mobile Publisher for the Privacy policy, App access, Data safety, and Financial features declarations.
- **[Create Service Account User and Find Your Google Play Developer ID](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_exp_gather_android_dev_ser_key_a.htm&release=264.0.0&type=5)**  
    To manage the distribution your branded app with your developer account, Mobile Publisher needs your Service Account User and Google Play Developer ID info.
- **[Grant Permission to Distribute Your Branded App](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_exp_gather_android_grant_perm_a.htm&release=264.0.0&type=5)**  
    Grant Salesforce permission to distribute your branded app.
- **[Register Your Firebase App for Mobile Publisher Android Push Notifications](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_exp_gather_android_push_a.htm&release=264.0.0&type=5)**  
    To set up push notifications for your Android app, provide Mobile Publisher with information from a Google Firebase project associated with your app. To get the required information, register your Android app and generate a private key. Then, submit the information to your app’s Setup for Mobile Publisher project.
- **[Find Your Managed Google Play Organization Info](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_exp_gather_android_play_org_b.htm&release=264.0.0&type=5)**  
    To distribute your branded app privately, Mobile Publisher needs your Managed Google Play Organization info. This step applies to private distribution only.
- **[Enter Your Information into Your Mobile Publisher Project for Android](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_exp_distribution_delegated_public_android_enter.htm&release=264.0.0&type=5)**  
    Now that you have all the information you need, go back to Mobile Publisher and fill out the necessary fields.