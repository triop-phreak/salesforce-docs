---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ac61eb409e51042a63d33d2f664c1a3a02ff3a17cf5d38f60bb8bec8706715f9
title: Enter Your Information into Your Mobile Publisher Project for Android
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_distribution_delegated_private_android_enter.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_distribution_delegated_private_android_enter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd1d610d54209a5532558367c164a27de5b2bab243c17232fabd9fea01116530
description: Now that we have all the information we need, we can go back to the Mobile Publisher and fill out the necessary fields.
products:
  - Mobile App
  - Cross Cloud
release: "264"
---
# Enter Your Information into Your Mobile Publisher Project for Android

Now that we have all the information we need, we can go back to the Mobile Publisher and fill out the necessary fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: production only (not sandbox)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6249e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6249e65 ">To create and modify a Mobile Publisher project:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6249e65 ">Manage mySalesforce Apps</td>
          </tr>
        </tbody>
      </table>

1. In the Mobile Publisher, go to the App Distribution section.
    
    ![Enter Android info](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-mysalesforce-264-0-0-production-enus/2a1b288f-09b6-4e52-b505-b39124aa3d91/mysalesforce/images/branded_apps_android_delegated_private_enter.png)
2. To enter your Google Play Developer Account information, click **Add**.
    
    ![Add google account](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-mysalesforce-264-0-0-production-enus/2a1b288f-09b6-4e52-b505-b39124aa3d91/mysalesforce/images/branded_apps_google_acct.png)
    
    - Name is chosen by you and is for Salesforce internal use only (the name can’t be changed after you save).
    - Google Play Developer Account ID is the set of numbers you copied to your clipboard from the URL of your browser address bar.
    - Service Account Private Key is the JSON file you saved to your computer from your Google Play Console.
3. Click **Save**.
4. Under Push Notifications, enter the information from your Google Firebase Console. See [Register Your Firebase App to Enable Mobile Publisher Android Push Notifications](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_gather_android_push.htm&release=264.0.0&type=5 "To set up push notifications for your Android app, provide Mobile Publisher with information from a Google Firebase project associated with your app. To get the required information, register your Android app and generate a private key. Then, submit the information to your app’s Setup for Mobile Publisher project.") for more information.
5. In the Private Distribution Information section, click **Add** to enter your Managed Google Play Organization information.
    
    ![Add managed google play account](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-mysalesforce-264-0-0-production-enus/2a1b288f-09b6-4e52-b505-b39124aa3d91/mysalesforce/images/branded_apps_android_managed_org_acct.png)
    
    - Organization Name is the name you copied from your Google Play for Work account.
    - Organization ID is the ID you copied from your Google Play for Work account that begins with LC0 or C0.
6. Click **Save**.

If you filled out the fields correctly, you’re ready to distribute your branded app to your users.