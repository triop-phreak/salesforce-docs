---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 67c3a2c316a63ec67f786acd8b222d6eaa99f30a658ed305d05e844a96b68fd3
title: Enter Your Information into Your Mobile Publisher Project for Android
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_exp_distribution_delegated_public_android_enter.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_exp_distribution_delegated_public_android_enter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e1dbdb06fabb6c6c028838421f597eda5b690b3fb9fa1c45733dbb31d28a6bf
description: Now that you have all the information you need, go back to Mobile Publisher and fill out the necessary fields.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Enter Your Information into Your Mobile Publisher Project for Android

Now that you have all the information you need, go back to Mobile Publisher and fill out the necessary fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: Lightning Experience</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: production only (not sandbox)</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5911e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5911e67 ">To create and modify a Mobile Publisher project:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5911e67 ">Manage mySalesforce Apps</td>
          </tr>
        </tbody>
      </table>

1. In Mobile Publisher, go to the App Distribution section.
    
    ![Enter your Android account](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/branded_apps_android_delegated_public.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png)
    
    Note The screenshot shows the public distribution view. If you selected private distribution, the App Distribution section shows a **Private Distribution Information** subsection under the Google Play Developer Account area.
2. To enter your Google Play Developer Account information, click **Add**.
    
    ![Add Google account](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/branded_apps_google_acct.png)
    
    - Choose the contents of the Name field. This field is for Salesforce internal use only and can’t be changed after you save.
    - Google Play Developer Account ID is the set of numbers that you copied to your clipboard from the URL of your browser address bar.
    - Service Account Private Key is the JSON file that you saved to your computer from your Google Play Console.
3. Save your work.
4. Confirm that the Push Notifications section shows the Firebase information you uploaded in the previous step. If you haven't completed that yet, see [Register Your Firebase App for Mobile Publisher Android Push Notifications](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_exp_gather_android_push_a.htm&release=264.0.0&type=5 "To set up push notifications for your Android app, provide Mobile Publisher with information from a Google Firebase project associated with your app. To get the required information, register your Android app and generate a private key. Then, submit the information to your app’s Setup for Mobile Publisher project.") before continuing.
5. For **private distribution only**: in the Private Distribution Information section, click **Add** to enter your Managed Google Play Organization information.
    
    ![Add managed Google Play account](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/branded_apps_android_managed_org_acct.png)
    
    - Organization Name is the name you copied from your Google Play for Work account.
    - Organization ID is the ID you copied from your Google Play for Work account that begins with LC0 or C0.
    
    To find these values, go to your Google Play for Work account, log in, and go to Settings. See [Find Your Managed Google Play Organization Info](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_exp_gather_android_play_org_b.htm&release=264.0.0&type=5 "To distribute your branded app privately, Mobile Publisher needs your Managed Google Play Organization info. This step applies to private distribution only.") for detailed steps.
6. For **private distribution only**: click **Save**.

If you filled out the fields correctly, you’re ready to distribute your branded app to your users.