---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f017b3365f5674acab3f46e2e4c95553c6653bbf8b9a20ad7bb73f75a4f6ab1
title: Salesforce as a Service Provider
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sso_sfdc_sp_rp_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sso_sfdc_sp_rp_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: caceddaf24f3bd68b059b318c453489ae1a198d1c309166846e1ad7efd57cab5
description: Configure single sign-on (SSO) so users can log in to your Salesforce org with their credentials from an identity provider or authentication provider. For this use case, you can define an identity provider with Security Assertion Markup Language (SAML). You can also use a predefined authentication provider, configure an OpenID Connect authentication provider, or create a custom authentication provider.
products:
  - Security
release: "264"
---
# Salesforce as a Service Provider

Configure single sign-on (SSO) so users can log in to your Salesforce org with their credentials from an identity provider or authentication provider. For this use case, you can define an identity provider with Security Assertion Markup Language (SAML). You can also use a predefined authentication provider, configure an OpenID Connect authentication provider, or create a custom authentication provider.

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
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note Depending on which protocol you use, the application a user accesses —a Salesforce org in this case—is referred to as the service provider or the relying party. These terms are interchangeable. When using SAML, service provider is a more common term. When using protocols that support both SSO and third-party data access, like OpenID Connect, the service provider is typically called the relying party.

## Define an Identity Provider with SAML

SAML is an open-standard authentication protocol that Salesforce uses for authentication with SSO. You can also use SAML to automatically create user accounts with Just-in-Time (JIT) provisioning. If your company already has an identity provider that uses SAML, you can configure Salesforce as the service provider. The identity provider then authenticates your org’s users.

When you configure Salesforce as the service provider using SAML, authenticated users can flow from a third-party identity provider into Salesforce.

For example, your company’s IT department uses Microsoft Active Directory (AD) as its identity provider. A user navigates to the org’s login page to log in. Behind the scenes, the org acting as the service provider sends the user to Microsoft AD with a SAML request. Microsoft AD returns a SAML response containing the SAML assertion that authenticates the user. The user is logged in and taken to the org’s home page.

## Use an Authentication Provider

In addition to SSO, most authentication providers you can set up for your org also support authorization to access third-party data. Because many authentication providers are used for SSO from social networking apps, like Facebook, this SSO solution is also known across Salesforce as social sign-on. Salesforce offers three ways to use authentication providers:

- Use a predefined authentication provider.
- Set up an authentication provider that supports OpenID Connect.
- Create a custom authentication provider for a third party that supports OAuth 2.0

Salesforce provides several predefined authentication providers, which are already set up. Predefined authentication providers use their own authentication protocols, which are similar to OpenID Connect.

You can also set up an authentication provider for a third party that supports OpenID Connect, such as Amazon or PayPal. OpenID Connect is an open-standard authentication protocol layered on top of the OAuth 2.0 authorization protocol.

Or, you can implement Apex to create a custom authentication provider for any third party that uses OAuth 2.0 for authorization.

Here’s an example of how you can use an authentication provider. You want users to log in to your org with their Google account credentials and then access their Google Drive. So you configure Google as an authentication provider for the org. When users navigate to the org’s login page, they can select the Google icon. They’re redirected to the Google login page, where they can enter their Google login credentials. After Google authenticates them, the users are asked to approve your org’s access to their Google Drive. After a successful authentication, users are redirected back to your org and logged in. From the org, they can view their Google Drive.

The previous example uses a predefined authentication provider, but OpenID Connect and custom authentication providers work similarly.

## Configuration Help

- **[SAML SSO with Salesforce as the Service Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_saml_setting_up.htm&release=264.0.0&type=5)**  
    SAML is an open-standard authentication protocol that Salesforce uses for single sign-on (SSO) into a Salesforce org from a third-party identity provider. You can also use SAML to automatically create user accounts with Just-in-Time (JIT) user provisioning.
- **[Authentication Provider SSO](https://help.salesforce.com/s/articleView?id=xcloud.sso_authentication_providers.htm&release=264.0.0&type=5)**  
    With authentication providers, your users can log in to your Salesforce org or Experience Cloud site with single sign-on (SSO) using credentials from a third party. Authentication providers also give your users access to protected third-party data. Salesforce offers several ways to configure authentication providers, such as with OpenID Connect or with a custom OAuth 2.0 configuration. Which protocol you can use depends on the third party.