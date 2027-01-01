---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 88bac70c5c0d9717a986247a21c1d7c069988f93727a5bd67cb214f5e833bc7e
title: "Step 3: Share Your SAML SSO Configuration with Your Identity Provider"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sso_saml_sp_endpoints.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sso_saml_sp_endpoints.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb89666816f0e634418950828e25e230e3485577b03926d39bffe688fbc32697
description: After setting up your org or Experience Cloud site as a SAML single sign-on (SSO) service provider, share configuration details, including SAML endpoints, with your identity provider.
products:
  - Security
release: "264"
---
# Step 3: Share Your SAML SSO Configuration with Your Identity Provider

After setting up your org or Experience Cloud site as a SAML single sign-on (SSO) service provider, share configuration details, including SAML endpoints, with your identity provider.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Federated Authentication is available in: <strong>All</strong>
                Editions</p>
              <p>Delegated Authentication is available in:
                <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>,
                <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong>
                Editions
              </p>
              <p style="margin-bottom:0;">Authentication Providers are available in:
                <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>,
                <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d82892e97">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82892e97 ">To view the settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82892e97 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82892e97 ">To edit the settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82892e97 ">
              <p>Customize Application </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">Modify All Data</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note If you’re experiencing issues with external users logging in to an Experience Cloud site for an existing configuration, it can be related to these endpoints being configured incorrectly. For external users, always use the endpoints in the **For Communities** section of your SAML configuration, not the endpoints under Your Organization.

When you save a SAML SSO setting, Salesforce generates SAML endpoints that your identity provider uses to connect to Salesforce. Salesforce generates these two endpoints for both orgs and Experience Cloud sites.

- Login URL—During the SSO flow, your identity provider sends SAML assertions to this endpoint.
- Logout URL—When a user logs out of the identity provider, the identity provider sends logout requests to this endpoint.

For orgs using SAML 2.0, but not Experience Cloud sites, Salesforce also generates an OAuth 2.0 token endpoint. If you configure [OAuth authorization flows](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_oauth_flows.htm&type=5&language=en_US) with your identity provider, it can send access token requests to this endpoint.

Your identity provider also requires information about your SAML SSO setting. Salesforce provides an XML file of your SAML configuration that you can share.

1. To see your SAML endpoints, go to your SSO setting. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Single Sign-On Settings**. Select the setting that you created.
    
    The SAML endpoints are listed at the bottom of the page under Endpoints.
2. Depending on your use case, find the appropriate endpoints and share them with your identity provider.
    
    - To set up SSO for internal org users, also known as employees, see the endpoints listed under Your Organization (1).
    - To set up SSO for external Experience Cloud users, also known as customers and partners, expand **For Communities** (2). Salesforce provides URLs for all the Experience Cloud sites configured in your org. Find the site that you want to configure SSO for.
    
    The Experience Cloud endpoints use your site’s primary URL. If you have multiple custom URLs for a single site, only the primary URL works for SSO.
    
    ![SAML single sign-on endpoints for orgs and for Experience Cloud sites (formerly known as communities)](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/sso/samlendpoints.png)
3. To get the XML file with your SAML configuration settings, click **Download Metadata** and share it with your identity provider. Your identity provider can then upload these configuration settings to more easily connect to your org or Experience Cloud site.

To complete your configuration, [Step 4: Add Single Sign-On Providers to the Login Page and Test the SSO Connection](https://help.salesforce.com/s/articleView?id=xcloud.sso_sp_test_connection.htm&release=264.0.0&type=5 "After you configure Salesforce as a SAML service provider, add the identity provider to your login page so that users can easily access it. Then, to confirm that users can successfully log in, test your SSO connection.").