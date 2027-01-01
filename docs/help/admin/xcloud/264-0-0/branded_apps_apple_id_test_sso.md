---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 25f0676e51388f64e7bb51d0cffc395bd5d6a05f921d6fc9af992b68a23bce85
title: Test Your Mobile Publisher App’s Single Sign-On with Apple ID
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_apple_id_test_sso.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_apple_id_test_sso.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cc7a3ba1f5224fb901e53b77ac654a5a0b99c4a0390d895e07451357aca237b7
description: Test your Mobile Publisher app’s SSO configuration.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Test Your Mobile Publisher App’s Single Sign-On with Apple ID

Test your Mobile Publisher app’s SSO configuration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: Lightning Experience</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: production only (not sandbox)</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25794e85">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25794e85 ">To create and modify a Mobile Publisher project:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25794e85 ">Manage mySalesforce Apps</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25794e85 ">To view the settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25794e85 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25794e85 ">To edit the settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25794e85 ">
              <p>Customize Application </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;"> Manage Auth. Providers</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Test SSO into your Salesforce org.
    1. From Setup, enter Domain in the Quick Find box, then select **My Domain**.
    2. Under Authentication Configuration, click **Edit**.
    3. Select Apple as your authentication service, and save the settings.
        
        ![Authentication Configuration](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/branded_apps_mydomain.png)
    4. Log out, and then go to the Salesforce org's My Domain login page.
    5. Choose the Apple authentication service, and enter your Apple credentials.
2. Test SSO into your Salesforce Experience Cloud site.
    1. If you haven't done so already, create the Apple authentication service account.
    2. Make sure that you have enough licenses for site users.
    3. From Setup, enter Digital Experiences in the Quick Find box and then click **All Sites**. Next to your site, select **Workspaces**.
    4. Select **Administration**, and then select **Login & Registration**.
        
        ![Configure login with Apple ID for the community](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/apple_authprovider_community_setting.png)
    5. Under Login, select the option to display your Apple auth. provider, and save the settings.
    6. Log out, and open your site login page.
    7. Click the Apple icon, and log in with your Apple credentials.
        
        ![Sample community login page with Apple ID](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/apple_authprovider_community_login.png)