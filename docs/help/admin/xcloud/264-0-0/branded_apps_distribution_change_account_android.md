---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d0da65daf16bf735b969d03e9c8807c0f2829842f7f2a419858fcfc4f338632
title: Change Distribution Account for Android
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_distribution_change_account_android.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_distribution_change_account_android.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d08b41808f3ef0bf0f2f7b78daf0346eb392b1f435379cd583c5be732d78963
description: Here’s how to change your distribution account for Android.
products:
  - Mobile App
  - Cross Cloud
release: "264"
---
# Change Distribution Account for Android

Here’s how to change your distribution account for Android.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: production only (not sandbox)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12406e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12406e64 ">To create and modify a Mobile Publisher project:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12406e64 ">Manage mySalesforce Apps</td>
          </tr>
        </tbody>
      </table>

1. From Setup, enter Mobile Publisher in the Quick Find box, then select **Mobile Publisher**.
2. Choose the app you want to change the distribution type for.
3. Go to the Customer Distribution Information section, and click **Add**.
    
    ![Change delegated account for Android](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-mysalesforce-264-0-0-production-enus/2a1b288f-09b6-4e52-b505-b39124aa3d91/mysalesforce/images/branded_apps_delegated_acct_change_android.png)
4. Read about the impact of changing your account and click **Confirm**.
    
    ![Change account confirm pop up](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-mysalesforce-264-0-0-production-enus/2a1b288f-09b6-4e52-b505-b39124aa3d91/mysalesforce/images/branded_apps_delegated_acct_change_confirm.png)
5. Add your new Google Play Developer Account.
    
    ![Add Google developer account](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-mysalesforce-264-0-0-production-enus/2a1b288f-09b6-4e52-b505-b39124aa3d91/mysalesforce/images/branded_apps_google_acct.png)
    
    - Name is chosen by you and is for Salesforce internal use only (the name can’t be changed after you save).
    - Google Play Developer Account ID is the set of numbers you copied to your clipboard from the URL of your browser address bar.
    - Service Account Private Key is the JSON file you saved to your computer from your Google Play Console.
6. Click **Save**.

The new Google Play Developer Account is selected by default.