---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 453c53b44a441bfc3f4bf5ba97332b82ae5c98ab41598bb15d1aed6e37d68064
title: Create an Identity Provider Chain
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sso_chain_idps.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sso_chain_idps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 98a9b8710159bc750ccc7feb644876d549d82478c650f688b9fd24889d86ed21
description: To simultaneously authenticate users for your Salesforce org and a third-party client app, create an identity provider chain. In this SSO configuration, a third party authenticates users for Salesforce, while Salesforce authenticates users for the client app. Users can log in to the third party and immediately access Salesforce and the client app. You can chain identity providers with SAML or OpenID Connect exclusively. Or, you can create a chain that implements two different authentication protocols.
products:
  - Security
release: "264"
---
# Create an Identity Provider Chain

To simultaneously authenticate users for your Salesforce org and a third-party client app, create an identity provider chain. In this SSO configuration, a third party authenticates users for Salesforce, while Salesforce authenticates users for the client app. Users can log in to the third party and immediately access Salesforce and the client app. You can chain identity providers with SAML or OpenID Connect exclusively. Or, you can create a chain that implements two different authentication protocols.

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
              <p>Federated Authentication is available in: <strong>All</strong> Editions</p>
              <p>Delegated
                Authentication is available in: <strong>Professional</strong>, <strong>Enterprise</strong>,
                <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong>
                Editions
              </p>
              <p style="margin-bottom:0;">Authentication Providers are available in: <strong>Professional</strong>,
                <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
                Editions
              </p>
            </td>
          </tr>
        </tbody>
      </table>

## Create a SAML-Only Chain

The SAML-only chain is especially effective when both Salesforce and the client app are set up for service provider-initiated SAML SSO. To create an identity provider chain using SAML, follow these instructions.

1. [SAML SSO with Salesforce as the Service Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_saml_setting_up.htm&release=264.0.0&type=5 "SAML is an open-standard authentication protocol that Salesforce uses for single sign-on (SSO) into a Salesforce org from a third-party identity provider. You can also use SAML to automatically create user accounts with Just-in-Time (JIT) user provisioning.") for your third-party identity provider.
2. [Salesforce as a SAML Identity Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_sfdc_idp_saml_parent.htm&release=264.0.0&type=5 "Set up single sign-on (SSO) by using your Salesforce org or Experience Cloud site as a SAML identity provider for an external service provider, such as Google Apps. In this SSO configuration, users log in to the service provider with their Salesforce credentials. To set up this configuration, enable Salesforce as an identity provider and integrate your service provider using the external client apps framework or the connected apps framework.") for your client app.

After you configure a SAML identity provider chain, users can log in to Salesforce from a third-party identity provider and immediately access the client app. The third-party identity provider authenticates users in Salesforce, and Salesforce authenticates users in the client app.

For example, you want your users to log in to Google and then directly access Salesforce and your mobile customer service app. To create a SAML-only chain, define your org as a SAML service provider with Google as the identity provider. Then configure Salesforce as a SAML identity provider for your mobile customer service app, which acts as the service provider.

## Create an OpenID Connect-Only Chain

With OpenID Connect, you can set up a third-party authentication provider to authenticate users for Salesforce. Authentication providers don't only authenticate users so they can log in to Salesforce. They also authorize Salesforce to access protected third-party data. To create an identity provider chain using OpenID Connect, follow these instructions.

1. [Configure an Authentication Provider Using OpenID Connect](https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_openid_connect.htm&release=264.0.0&type=5 "To configure single sign-on (SSO) with Salesforce as the relying party for a third-party OpenID provider, set up an authentication provider that implements OpenID Connect. With this configuration, your users can log in to Salesforce from the OpenID provider and authorize Salesforce to access protected data.") for your third-party OpenID Connect provider. The authentication provider allows users to log in to Salesforce with third-party credentials.
2. [Integrate Service Providers as Connected Apps with OpenID Connect](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_create_openid_connect.htm&release=264.0.0&type=5 "To integrate a service provider with your Salesforce org, you can use a connected app that implements OpenID Connect for user authentication. To use this option, the service provider must accept OpenID Connect tokens. Configure a connected app with the OpenID Connect scope for your service provider. The OpenID Connect scope passes user information in an ID token. Users can then log in to the external app with their Salesforce or Experience Cloud credentials.") for your client app. With OpenID Connect, there's no need to enable Salesforce as an identity provider.

After you configure an OpenID Connect identity provider chain, users can log in to Salesforce from a third-party authentication provider and immediately access the client app. The third-party authentication provider authenticates users in Salesforce, and Salesforce authenticates users in the client app.

For example, you want your users to log in to your org with Amazon credentials and then log in to your custom mobile app. To create this chain, you set up an OpenID Connect authentication provider for Amazon, enabling users to log in to your org from Amazon. Then, you enable your org as an identity provider and integrate the custom mobile app as an OpenID Connect connected app.

## Create a Chain That Implements Two Protocols

If you have two apps that implement different protocols, you can use Salesforce to link them. You can create an identity provider chain that implements SAML and OpenID Connect. You can also configure a chain with a third party that implements a custom authentication protocol.

For example, you want your users to authenticate into Salesforce with Facebook credentials and then directly access Workday. Facebook implements its own custom authentication protocol, while Workday uses SAML. Here's how you can configure SSO so that your users can move easily from Facebook to Salesforce to Workday.

1. [Configure a Facebook Authentication Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_facebook.htm&release=264.0.0&type=5 "Configure a Facebook authentication provider so your users can log in to Salesforce using their Facebook credentials."), which allows Facebook to authenticate users for Salesforce.
2. [Salesforce as a SAML Identity Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_sfdc_idp_saml_parent.htm&release=264.0.0&type=5 "Set up single sign-on (SSO) by using your Salesforce org or Experience Cloud site as a SAML identity provider for an external service provider, such as Google Apps. In this SSO configuration, users log in to the service provider with their Salesforce credentials. To set up this configuration, enable Salesforce as an identity provider and integrate your service provider using the external client apps framework or the connected apps framework.") to authenticate users for Workday.

Salesforce provides several predefined authentication providers for third parties that implement custom protocols. You can also create a custom authentication provider with Apex. For more information, see [Authentication Provider SSO](https://help.salesforce.com/s/articleView?id=xcloud.sso_authentication_providers.htm&release=264.0.0&type=5 "With authentication providers, your users can log in to your Salesforce org or Experience Cloud site with single sign-on (SSO) using credentials from a third party. Authentication providers also give your users access to protected third-party data. Salesforce offers several ways to configure authentication providers, such as with OpenID Connect or with a custom OAuth 2.0 configuration. Which protocol you can use depends on the third party.").