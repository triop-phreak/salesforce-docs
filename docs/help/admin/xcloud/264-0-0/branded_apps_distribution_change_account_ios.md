---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a543eb009ae2e37c8f74cf57727c2efc9ce84c28707ef8e1162c9eb9dfb89be
title: Change Distribution Account for iOS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_distribution_change_account_ios.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_distribution_change_account_ios.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dbec3ebd68bf6c73091268abb5fe3847eaabdf2bde92aaa9411597bf201dcb79
description: Here’s how to change your distribution account for iOS.
products:
  - Mobile App
  - Cross Cloud
release: "264"
---
# Change Distribution Account for iOS

Here’s how to change your distribution account for iOS.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: production only (not sandbox)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1512e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1512e64 ">To create and modify a Mobile Publisher project:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1512e64 ">Manage mySalesforce Apps</td>
          </tr>
        </tbody>
      </table>

1. From Setup, enter Mobile Publisher in the Quick Find box, then select **Mobile Publisher**.
2. Choose the app you want to change the distribution type for.
3. Go to the Customer Distribution Information section, and click **Add**.
    
    ![Change delegated account](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-mysalesforce-264-0-0-production-enus/2a1b288f-09b6-4e52-b505-b39124aa3d91/mysalesforce/images/branded_apps_delegated_acct_change.png)
4. Read about the impact of changing your account and click **Confirm**.
    
    ![Change account confirm pop up](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-mysalesforce-264-0-0-production-enus/2a1b288f-09b6-4e52-b505-b39124aa3d91/mysalesforce/images/branded_apps_delegated_acct_change_confirm.png)
5. Add your new Apple Developer Team Account.
    
    ![Add Apple developer team account](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-mysalesforce-264-0-0-production-enus/2a1b288f-09b6-4e52-b505-b39124aa3d91/mysalesforce/images/branded_apps_ios_dev_team_acct.png)
    
    - Team Name is the name from your Apple Developer Account.
    - Team ID is the ID from your Apple Developer Account.
6. Click **Save**.

The new Apple Developer Team Account is selected by default.