---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 90b9bdf3e73c8f47d2561b9c087fbe12265a97e5eb0cd64100fe3bb6b71e5961
title: Add an Authentication Provider to Your Experience Cloud Site’s Login Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sso_provider_customer_add_login_option.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_customer_add_login_option.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 706b6251194aaa22c4377b565abd3c43739d951e5a7fed64d83d22454ddfd60b
description: After you set up an authentication provider, make it easy for customers and partners to use it by adding it to your Experience Cloud site’s login page.
products:
  - Security
release: "264"
---
# Add an Authentication Provider to Your Experience Cloud Site’s Login Page

After you set up an authentication provider, make it easy for customers and partners to use it by adding it to your Experience Cloud site’s login page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d68340e68">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68340e68 ">To customize an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68340e68 ">
              <ul>
                <li>Be a member of the site AND Create and Set Up Experiences<p>OR</p>
                </li>

                <li>Be a member of the site AND View Setup and Configuration AND be an experience
                  admin, publisher, or builder in that site</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68340e68 ">To publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68340e68 ">
              <ul>
                <li>Be a member of the site AND Create and Set Up Experiences<p>OR</p>
                </li>

                <li>Be a member of the site AND an experience admin or publisher in that site</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68340e68 ">To edit the authentication provider settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68340e68 ">
              <p>Customize Application </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;"> Manage Auth. Providers</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **All Sites**.
2. Next to your site, click **Workspaces**.
3. Select **Administration**, and then select **Login & Registration**.
4. Under Login Page Setup, select an authentication provider to show on the login page.
5. Save your settings.
6. To see your changes, click **Settings**, and then open your site URL in a private (incognito) browser.
    
    Your authentication provider appears as a button under the login form. When users click the button, they’re redirected to the provider to log in.