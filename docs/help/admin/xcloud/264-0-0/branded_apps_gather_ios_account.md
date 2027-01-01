---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e40d9a5ff6cadb8ba22719dd27b33918df50d097bb55716a4a67b32887dd5f2f
title: Find Your Apple Deployment Programs Account Info
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_gather_ios_account.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_gather_ios_account.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 89e2a23d6865582f8ebe899a8f1e1b5f3cf9dbb7cc5a4905c199570c2ff3fefe
description: Before you can distribute your branded app, add your Apple Development Programs Account credentials to Mobile Publisher.
products:
  - Mobile App
  - Cross Cloud
release: "264"
---
# Find Your Apple Deployment Programs Account Info

Before you can distribute your branded app, add your Apple Development Programs Account credentials to Mobile Publisher.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: production only (not sandbox)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1368e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1368e64 ">To create and modify a Mobile Publisher project:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1368e64 ">Manage mySalesforce Apps</td>
          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-mysalesforce-264-0-0-production-enus/2a1b288f-09b6-4e52-b505-b39124aa3d91/images/icon_important.png)

Important You need an Apple Business Manager (ABM) ID for each country that you want to privately distribute your app in. For example, if you want to distribute your app in India, you must have a valid Apple Business Manager (ABM) ID in that country.

1. In the Private Distribution Information section, click **\+ Add** to enter your Apple Deployment Programs Account.
    
    ![add Apple account](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-mysalesforce-264-0-0-production-enus/2a1b288f-09b6-4e52-b505-b39124aa3d91/mysalesforce/images/branded_apps_ios_deploy_acct.png)
    
    - Organization Name is the registered name of your Apple Business Manager.
    - Organization DEP Customer ID is the Organization ID listed in your Apple Business Manager. Sometimes the Organization DEP Customer ID is referred to as Organization ID.
2. To find the Organization Name and Organization DEP Customer ID:
    1. Go to [https://business.apple.com](https://business.apple.com) and log into your Apple Business Manager account as a user with the Administrator role.
    2. Click your name in the bottom-left sidebar.
    3. Navigate to Preferences and select **Enrollment Information**.
    4. Under the Organization Info section, locate your Organization Name and Organization DEP Customer ID (Organization ID).
3. Enter your Organization Name and Organization DEP Customer ID in the Add an Apple Deployment Programs Account page.
4. Save your changes.