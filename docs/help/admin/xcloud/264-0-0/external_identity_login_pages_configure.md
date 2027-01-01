---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a2abd2e7db88a9a008763f79e464650cf643e70005aecc49f1c49f4be3e1d0c8
title: Configure Your Login Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/external_identity_login_pages_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.external_identity_login_pages_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e0340cc419374a2d7824d4a4b60c9e303820005368fb0b39ceb09e036837aea8
description: After you decide which login page you want to set up, configure your login page in the Administration workspace.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Configure Your Login Page

After you decide which login page you want to set up, configure your login page in the Administration workspace.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7937e49">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7937e49 ">To access Experience Workspaces:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7937e49 ">
              <ul>
                <li>Access Experience Management OR Manage Experiences OR Create and Set Up
                  Experiences</li>
                <li>AND is a member of the Experience Cloud site</li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7937e49 ">To create and edit Visualforce pages:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7937e49 ">Customize Application</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7937e49 ">To edit Apex classes:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7937e49 ">
              <ul>
                <li>Author Apex</li>
                <li> AND Customize Application</li>
              </ul>
            </td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter All Sites, and then select **All Sites**.
2. Next to your site name, click **Workspaces**.
3. Select **Administration**, and then select **Login & Registration**.
4. Under Login Page Setup, for Login Page Type, select one of these options.
    1. To choose the Default, select **Default Page**.
    2. To choose the Login Discovery Page, select **Login Discovery Page**, and then [create a custom Login Discovery page](https://help.salesforce.com/s/articleView?id=external_identity_passwordless_login_in_apex.htm&language=en_US) and [customize the LoginDiscovery handler](https://help.salesforce.com/s/articleView?id=xcloud.external_identity_passwordless_login_customize_discovery_handler.htm&type=5&language=en_US) using passwordless login.
    3. To choose the Experience Builder Page, select **Experience Builder Page**, click ![Lookup magnifying glass icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/resources-global/_corporate/images/lookup.png), and select **login**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/images/icon_note.png)
        
        Note To access the Experience Builder Page, you must first publish your site.
    4. To use a custom Visualforce page, select **Visualforce Page**, click ![Lookup magnifying glass icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/resources-global/_corporate/images/lookup.png), and then select your custom page.
        
        You can select this option only for Aura sites. If you selected this option for an LWR site before Summer ’23, the site can continue to use a Visualforce page for the login page. However, if you switch your LWR site to another login page type, you can’t go back to using a Visualforce page. For detailed information about creating a Visualforce login page, see [Create a Custom Login Page in Visualforce](https://help.salesforce.com/s/articleView?id=xcloud.external_identity_custom_login_page_login.htm&type=5&language=en_US).
5. (Optional) To let employees use their internal Salesforce credentials to log in to your site, select **Allow employees to log in directly to an Experience Cloud Site**.
    
    Employees must be members of the site to log in directly from the site login page. After they log in, your internal users land on the site home page.
6. Select which login options to display.
    
    By default, users log in to the site using the default site username and password. To allow users to log in with single sign-on (SSO) from an authentication provider or SAML identity provider, select an SSO option from the list.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/images/icon_important.png)
    
    Important You must configure SSO options before they display on this page. For more information, see [Single Sign-On for Salesforce Customer Identity](https://help.salesforce.com/s/articleView?id=xcloud.external_identity_single_sign_on_use_cases.htm&type=5&language=en_US).