---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b21eb1fcbe8f560e3c85483a3d97521f784a6dfc0ba9e4db12833424dbdf9f46
title: SAML SSO with Salesforce as the Service Provider
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sso_saml_setting_up.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sso_saml_setting_up.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6888c0b15a94451be002c05ef8eae4215709c905ccbafef02f52470a9ed7bf53
description: SAML is an open-standard authentication protocol that Salesforce uses for single sign-on (SSO) into a Salesforce org from a third-party identity provider. You can also use SAML to automatically create user accounts with Just-in-Time (JIT) user provisioning.
products:
  - Security
release: "264"
---
# SAML SSO with Salesforce as the Service Provider

SAML is an open-standard authentication protocol that Salesforce uses for single sign-on (SSO) into a Salesforce org from a third-party identity provider. You can also use SAML to automatically create user accounts with Just-in-Time (JIT) user provisioning.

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
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d58228e97">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58228e97 ">To view the settings:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58228e97 ">View Setup and Configuration</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58228e97 ">To edit the settings:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58228e97 ">
            <p>Customize Application </p>
            <p style="margin-bottom:0;">AND</p>
            <p style="margin-bottom:0;">Modify All Data</p>
          </td>

        </tr>
      </tbody>
    </table>

When you configure Salesforce as the service provider using SAML, authenticated users can flow from a third-party identity provider into Salesforce.

SAML allows your identity provider to exchange user information with Salesforce. When a user tries to log in, your identity provider sends SAML assertions containing facts about the user to Salesforce. Salesforce receives the assertion, validates it against your Salesforce configuration, and gives the user to access your org.

If your users can’t log in, [review the SAML login history](https://help.salesforce.com/s/articleView?id=xcloud.sso_saml_login_history.htm&release=264.0.0&type=5 "When users fail to log in to your org with single sign-on (SSO), search the login history to find out why. For example, see if a login failure is related to the SAML assertion or to your Salesforce configuration.") to determine why. Use the [SAML Assertion Validator](https://help.salesforce.com/s/articleView?id=xcloud.sso_saml_validation.htm&release=264.0.0&type=5 "Use the SAML Assertion Validator to troubleshoot single sign-on (SSO) login problems and identify errors in SAML assertions sent by your identity provider.") to troubleshoot errors in the SAML assertion.

## Configuration Help

To configure SSO into your org, establish a SAML identity provider, and follow these general steps.

- **[Configure SSO with Salesforce as a SAML Service Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_saml.htm&release=264.0.0&type=5)**  
    Configure your Salesforce org or Experience Cloud site as a service provider with SAML single sign-on (SSO). With this SAML configuration, your users can log in to Salesforce with credentials from an external identity provider.
- **[Set Up an External Identity Provider to Encrypt SAML Assertions](https://help.salesforce.com/s/articleView?id=xcloud.sso_saml_sp_encrypt_assertions.htm&release=264.0.0&type=5)**  
    When you configure Salesforce as the service provider in a SAML single sign-on (SSO) configuration, you can pick a saved certificate to decrypt inbound assertions from external identity providers. These instructions show you how to edit your SSO configuration so that your external identity provider can encrypt SAML assertions.
- **[Customize SAML Start, Login, Logout, and Error Pages](https://help.salesforce.com/s/articleView?id=xcloud.sso_saml_start_stop_pages.htm&release=264.0.0&type=5)**  
    When you configure SAML single sign-on (SSO) into Salesforce, you define URLs for the pages users see throughout the SSO flow. Your identity provider can provide the URLs for the start, login, and logout pages. Or you can provide your own URLs for these pages. You can also specify a custom error page.
- **[Example SAML Assertions](https://help.salesforce.com/s/articleView?id=xcloud.sso_saml_assertion_examples.htm&release=264.0.0&type=5)**  
    Salesforce supports several SAML assertion formats sent by your identity provider, with extra requirements for specific features like encrypted assertions and Just-in-Time (JIT) provisioning. To help your identity provider determine the format of SAML assertions to use with your Salesforce org, share these examples.
- **[View and Edit Single Sign-On Settings](https://help.salesforce.com/s/articleView?id=xcloud.sso_saml_detail.htm&release=264.0.0&type=5)**  
    After you configure your Salesforce org to use SAML, you can manage the SAML configuration from the Single Sign-On Settings page.
- **[Review the Login History](https://help.salesforce.com/s/articleView?id=xcloud.sso_saml_login_history.htm&release=264.0.0&type=5)**  
    When users fail to log in to your org with single sign-on (SSO), search the login history to find out why. For example, see if a login failure is related to the SAML assertion or to your Salesforce configuration.
- **[Just-in-Time Provisioning for SAML](https://help.salesforce.com/s/articleView?id=xcloud.sso_jit_about.htm&release=264.0.0&type=5)**  
    Use Just-in-Time (JIT) provisioning to automatically create a user account in your Salesforce org the first time a user logs in with a SAML identity provider. JIT provisioning can reduce your workload and save time because you don’t provision users or create user accounts in advance.