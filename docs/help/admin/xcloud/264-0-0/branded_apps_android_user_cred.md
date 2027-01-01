---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8653f72dc81582d4136080ae5e7c5b35d0437573f305b7047cacb447af151bb0
title: Update Test User Credentials
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_android_user_cred.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_android_user_cred.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b42d328d817ee921ba91191f31179231af6b6aa2a4bf28388522f00a444342e
description: Google reviews apps by logging in as a user to check the functionality. Update the test user credentials in your Google Play Console account to avoid any app rejections.
products:
  - Mobile App
  - Cross Cloud
release: "264"
---
# Update Test User Credentials

Google reviews apps by logging in as a user to check the functionality. Update the test user credentials in your Google Play Console account to avoid any app rejections.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: production only (not sandbox)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5994e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5994e64 ">To create and modify a Mobile Publisher project:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5994e64 ">Manage mySalesforce Apps</td>
          </tr>
        </tbody>
      </table>

Log in to your Google Play Console with your Google Play Developer account before completing these steps.

1. Open the Google Play Console, and go to the [App content](https://play.google.com/console/app/app-content/summary) page.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-mysalesforce-264-0-0-production-enus/2a1b288f-09b6-4e52-b505-b39124aa3d91/images/icon_note.png)
    
    Note If you’ve previously added instructions for app access and you want to make changes, select **Manage** instead of **Start**.
2. Under **App access**, select **Start**.
3. Select the **All or some functionality is restricted** button.
4. Click **\+ Add new instructions** and provide your access details such as the username and password.
5. In the **Any other instructions** field let Google know if there’s anything special or unique about your login mechanisms.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-mysalesforce-264-0-0-production-enus/2a1b288f-09b6-4e52-b505-b39124aa3d91/images/icon_note.png)
    
    Note If you want Google to review your sandbox site, and you’ve entered your sandbox URL in Setup for Mobile Publisher, provide the Google reviewers with instructions on how to [switch your app to the sandbox testing mode](https://help.salesforce.com/s/articleView?id=xcloud.s1_branded_apps_test_commun_android.htm&type=5&language=en_US).
6. Enter the word Production or Sandbox for the Experience Cloud site you’re providing credentials for.
7. If there are any other pages in your Experience Cloud site where login is required, provide the navigation path to it.
8. If applicable, include information such as one-time password, multi-factor authentication, or logins with more than two fields.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-mysalesforce-264-0-0-production-enus/2a1b288f-09b6-4e52-b505-b39124aa3d91/images/icon_note.png)
    
    Note To avoid an app rejection due to sign-in issues, we recommend that you disable two-factor authentication and single sign-on (SSO) for the test user.
9. Save your changes.