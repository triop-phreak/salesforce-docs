---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c52d207ad9ceef900aef0301be6c3697e0ec6e28a5683964fae8be9ce7e25791
title: Set Up Public Distribution for iOS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_distribution_delegated_public_ios.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_distribution_delegated_public_ios.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 82a39c743cb77c4d172df355dd27c3a6bba3ff1a69aca2f30908f3ced52d8207
description: Let’s get your branded app ready for distribution on the public App Store.
products:
  - Mobile App
  - Cross Cloud
release: "264"
---
# Set Up Public Distribution for iOS

Let’s get your branded app ready for distribution on the public App Store.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: production only (not sandbox)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2619e68">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2619e68 ">To create and modify a Mobile Publisher project:</td>
          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2619e68 ">Manage mySalesforce Apps</td>
        </tr>
      </tbody>
    </table>

Mobile Publisher needs certain pieces of information from your Apple Developer account to distribute your branded app. To participate in the Mobile Publisher program for iOS apps, you must have an Apple Developer Program account enrolled as an organization. See the Enrolling as an Organization section in [What You Need To Enroll](https://developer.apple.com/programs/enroll/).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-mysalesforce-264-0-0-production-enus/2a1b288f-09b6-4e52-b505-b39124aa3d91/images/icon_important.png)

Important To distribute your Mobile Publisher app using the Fully Managed or Binary Upload distribution methods, your Apple Developer account must have an [iOS distribution certificate](https://developer.apple.com/help/account/certificates/certificates-overview/) available for your app. By default, Mobile Publisher generates an iOS distribution certificate from your Apple Developer account. However, if you’ve reached the limit for iOS distribution certificates, you must make one available to distribute your app.

Before you submit your app, verify that your Apple Developer account has an iOS distribution certificate available. To verify, log in to your Apple Developer account, go to the **Certificates, Identifiers & Profiles** page, and click **+** to add a new certificate. If you get an error that there are no iOS distribution certificates available, then you’ve reached the limit and you must make a certificate available for your Mobile Publisher app. If you don’t get an error, you can cancel the new certificate and proceed to submit your app to Mobile Publisher.

1. **[Choose Distribution Type](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_gather_ios_grant_perm.htm&release=264.0.0&type=5)**  
    First, we must choose the correct distribution type for your branded app.
2. **[Register Salesforce Bundle ID](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_ios_register_bundle.htm&release=264.0.0&type=5)**  
    Register your Salesforce bundle ID with your Apple developer account.
3. **[Create a Placeholder App with Privacy Questions and Age Ratings](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_gather_ios_empty_app.htm&release=264.0.0&type=5)**  
    Create a placeholder app in your App Store Connect account.
4. **[Update Test User Credentials](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_gather_ios_user_cred.htm&release=264.0.0&type=5)**  
    Update the test user credentials in your App Store Connect account to avoid app rejections.
5. **[Invite Salesforce to Your App Store Connect Account](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_gather_ios_invite_sfdc.htm&release=264.0.0&type=5)**  
    To distribute your branded app, grant Salesforce with App Manager access to your App Store Connect.
6. **[Record Your Apple Developer Team Account Info](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_gather_ios_dev_team.htm&release=264.0.0&type=5)**  
    Mobile Publisher needs your Apple developer team name and ID to distribute your branded app.
7. **[Enter Your Apple Developer Information into Your Mobile Publisher Project](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_distribution_delegated_public_ios_enter.htm&release=264.0.0&type=5)**  
    After your prep work, return to your Mobile Publisher project and enter your Apple Developer Team Account information.