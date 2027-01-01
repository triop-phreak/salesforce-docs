---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f25dcb8d810e9f593e38c80f10e82a3d5739d8c5f47db617ec4923e0cac854e
title: Add an Authentication Provider to Your Org’s Login Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sso_provider_org_login_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_org_login_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a31be189c3f8ecde5e2fa907414eec2a67227f9b78fe57c93387114678c6a85
description: After you set up an authentication provider, make it easy for your employees to use it by adding it to your org’s login page.
products:
  - Security
release: "264"
---
# Add an Authentication Provider to Your Org’s Login Page

After you set up an authentication provider, make it easy for your employees to use it by adding it to your org’s login page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21599e68">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21599e68 ">To view the settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21599e68 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21599e68 ">To edit the settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21599e68 ">
              <p>Customize Application </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;"> Manage Auth. Providers</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **My Domain**.
2. Next to Authentication Configuration, click **Edit**.
3. For Authentication Service, select your authentication provider.
4. Save the settings.
5. In a private (incognito) browser, open your Salesforce login URL.
    
    Your authentication provider appears as a button under the login form. When users click the button, they’re redirected to the provider to log in.