---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a1fc17e26db6afa0ee5c8db7e896fa3635e05555792c342a59d1b106fda9cf5d
title: Set Up Delegated Private Distribution for iOS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_distribution_delegated_private_ios.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_distribution_delegated_private_ios.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd45a2e209e22ad816007ae93112cdd77065f4845ee8e39824373af8b1ab5fde
description: Let’s get your branded app ready for distribution on the private Apple App store.
products:
  - Mobile App
  - Cross Cloud
release: "264"
---
# Set Up Delegated Private Distribution for iOS

Let’s get your branded app ready for distribution on the private Apple App store.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: production only (not sandbox)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2363e68">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2363e68 ">To create and modify a Mobile Publisher project:</td>
          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2363e68 ">Manage mySalesforce Apps</td>
        </tr>
      </tbody>
    </table>

Mobile Publisher needs certain pieces of information from your Apple Developer account to distribute your branded app.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-mysalesforce-264-0-0-production-enus/2a1b288f-09b6-4e52-b505-b39124aa3d91/images/icon_note.png)

Note If you haven’t signed up for an Apple Developer account, click [here](https://developer.apple.com/programs/enroll/) to sign up.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-mysalesforce-264-0-0-production-enus/2a1b288f-09b6-4e52-b505-b39124aa3d91/images/icon_important.png)

Important Salesforce requires one Distribution Signing Certificate and one push token from your Apple Developer account to distribute and maintain your branded app.

To participate in the Mobile Publisher program for iOS Delegate apps, you must have an Apple Developer Program account enrolled as an Organization. See Enrolling as an Organization at [https://developer.apple.com/programs/enroll/](https://developer.apple.com/programs/enroll/).

1. **[Choose Distribution Type](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_gather_private_ios_grant_perm.htm&release=264.0.0&type=5)**  
    First, we must choose the correct distribution type for your branded app.
2. **[Register Salesforce Bundle ID](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_private_ios_register_bundle.htm&release=264.0.0&type=5)**  
    Register your Salesforce bundle ID with your Apple developer account.
3. **[Find Your Apple Deployment Programs Account Info](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_gather_ios_account.htm&release=264.0.0&type=5)**  
    Before you can distribute your branded app, add your Apple Development Programs Account credentials to Mobile Publisher.
4. **[Create a Placeholder App with Privacy Questions and Age Ratings](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_gather_private_ios_empty_app.htm&release=264.0.0&type=5)**  
    Create a placeholder app in your App Store Connect account.
5. **[Invite Salesforce to Your App Store Connect Account](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_gather_private_ios_invite_sfdc.htm&release=264.0.0&type=5)**  
    To distribute your branded app, grant Salesforce with App Manager access to your App Store Connect.
6. **[Record Your Apple Developer Team Account Info](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_gather_private_ios_dev_team.htm&release=264.0.0&type=5)**  
    Mobile Publisher needs your Apple developer team name and ID to distribute your branded app.
7. **[Enter Your Apple Developer Information into Your Mobile Publisher Project](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_distribution_delegated_private_ios_enter.htm&release=264.0.0&type=5)**  
    Now that we’ve done all our prep work, we can go back to your Mobile Publisher project and enter your Apple Developer Team Account information.