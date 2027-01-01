---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a64a6dca91280f88a72dbd12587149bed15fd51b80e3f93bc18a7bc0400e0b9e
title: Enable Just-in-Time Provisioning
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sso_jit_enable_jit.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sso_jit_enable_jit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64d6cd405a28873516087c73246b5c7aeafc2d6d2ae513c1c9ae980847acc3da
description: Enable Just-in-Time (JIT) provisioning in Salesforce to automatically create or update user accounts when users first log in to Salesforce with SAML single sign-on (SSO).
products:
  - Security
release: "264"
---
# Enable Just-in-Time Provisioning

Enable Just-in-Time (JIT) provisioning in Salesforce to automatically create or update user accounts when users first log in to Salesforce with SAML single sign-on (SSO).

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d65020e97">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65020e97 ">To view the settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65020e97 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65020e97 ">To edit the settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65020e97 ">
              <p>Customize Application </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">Modify All Data</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you can enable JIT provisioning, configure SAML SSO with Salesforce as a service provider.

Enable JIT in Salesforce Setup.

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Single Sign-On Settings**.
2. For the SAML Single Sign-On Settings that you want to enable JIT, select **Edit** .
3. In SAML Single Sign-On Settings, select **User Provisioning Enabled** in the Just-in-time User Provisioning section.
4. Select a User Provisioning Type.
    
    - Standard—Provisions users automatically using attributes in the SAML assertion.
    - Custom SAML JIT with Apex handler—Provisions users based on logic in an Apex class.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)
        
        Note If you’re using Professional Edition, you can enable Standard JIT provisioning only.
5. If you selected Standard, save your changes, and then test the SSO connection. If you selected Custom SAML JIT with Apex handler, go to the next step.
6. For SAML JIT Handler, select an existing Apex class as the SAML JIT handler class.
    
    This class must implement the [SamlJitHandler interface](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_interface_Auth_SamlJitHandler.htm). If you don’t have an Apex class, you can generate one by clicking Automatically create a SAML JIT handler template. Edit this class, and modify the default content before you use it. For more information, see Edit the Just-in-Time Handler.
7. For Execute Handler As, select the user that runs the Apex class. The user must have the Manage Users permission.
8. For SAML Identity Type, select Assertion contains the Federation ID from the User object. If your identity provider previously used the Salesforce username, tell them to use the Federation ID. JIT provisioning requires a Federation ID as the user type.
9. Save your changes.

After enabling JIT, edit the SAML JIT handler Apex class if you configured a Custom SAML JIT with Apex handler, then test your SSO connection.

If you configured a Standard JIT User Provisioning Type, test your SSO connection by trying to access the identity provider’s application. Your identity provider directs the user’s browser to POST a form containing SAML assertions to the Salesforce login page. Each assertion is verified, and if successful, users can log in with SSO.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note Only one signature is required in your SAML settings, on either the response or the assertion. But if both signatures are present, Salesforce validates them both.

If you have difficulty using SSO, use the [SAML Assertion Validator](https://help.salesforce.com/s/articleView?id=xcloud.sso_saml_validation.htm&release=264.0.0&type=5 "Use the SAML Assertion Validator to troubleshoot single sign-on (SSO) login problems and identify errors in SAML assertions sent by your identity provider.").

If your users have problems using SSO, [review the SAML login history](https://help.salesforce.com/s/articleView?id=xcloud.sso_saml_login_history.htm&release=264.0.0&type=5 "When users fail to log in to your org with single sign-on (SSO), search the login history to find out why. For example, see if a login failure is related to the SAML assertion or to your Salesforce configuration.") to determine the problem, and share what you find with your identity provider.

If you’re using SAML version 2.0, the OAuth 2.0 Token Endpoint field is populated after you configure SAML. Use the token with the [OAuth 2.0 Web Server Flow](https://help.salesforce.com/articleView?id=remoteaccess_oauth_web_server_flow.htm&language=en_US).