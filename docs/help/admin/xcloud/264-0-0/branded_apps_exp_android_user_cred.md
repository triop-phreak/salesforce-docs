---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ce1328ead74142a6af882f4ac6ba191b847c7c90cc68d405a2407e83f56b71a
title: Update Test User Credentials
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_exp_android_user_cred.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_exp_android_user_cred.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e8850409aedb6f4837c3d1d56ad2fcf9c44f5f6d5cdfec19ae747fb205d5420
description: Google reviews apps by logging in as a user to check the functionality. Update the test user credentials in your Google Play Console account to avoid any app rejections. This step applies to public distribution only.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Update Test User Credentials

Google reviews apps by logging in as a user to check the functionality. Update the test user credentials in your Google Play Console account to avoid any app rejections. This step applies to public distribution only.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: Lightning Experience</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: production only (not sandbox)</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14461e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14461e55 ">To create and modify a Mobile Publisher project:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14461e55 ">Manage mySalesforce Apps</td>
          </tr>
        </tbody>
      </table>

Log in to your Google Play Console with your Google Play Developer account before completing these steps.

1. Open the Google Play Console, and go to the [App content](https://play.google.com/console/app/app-content/summary) page.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png)
    
    Note If you’ve previously added instructions for app access and you want to make changes, select **Manage** instead of **Start**.
2. Under **App access**, select **Start**.
3. Select the **All or some functionality is restricted** button.
4. Click **\+ Add new instructions** and provide your access details such as the username and password.
5. In the **Any other instructions** field let Google know if there’s anything special or unique about your login mechanisms.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png)
    
    Note If you want Google to review your sandbox site, and you’ve entered your sandbox URL in Setup for Mobile Publisher, provide the Google reviewers with instructions on how to [switch your app to the sandbox testing mode](https://help.salesforce.com/s/articleView?id=xcloud.s1_branded_apps_test_commun_android.htm&type=5&language=en_US).
6. Enter the word Production or Sandbox for the Experience Cloud site you’re providing credentials for.
7. If there are any other pages in your Experience Cloud site where login is required, provide the navigation path to it.
8. If applicable, include information such as one-time password, multi-factor authentication, or logins with more than two fields.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png)
    
    Note To avoid an app rejection due to sign-in issues, we recommend that you disable two-factor authentication and single sign-on (SSO) for the test user.
9. Save your changes.