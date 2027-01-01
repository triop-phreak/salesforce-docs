---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f55b6a375b78bd2a74cfd59eaad1fca6b1fb8ebf18e0741159898d4e6f3ca239
title: Salesforce as Service Provider and Identity Provider for SSO
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sso_sfdc_both_sp_idp.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sso_sfdc_both_sp_idp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8e87a2a7385aab48b83976b690b8b8ac1a986391e9393b5bcbca90982ea03ea4
description: Depending on your authentication needs, you can create an identity provider chain, configure SAML single sign-on (SSO) across multiple orgs or Experience Cloud sites, or use the predefined Salesforce authentication provider. If you want users to log in to Salesforce from a third-party identity provider and immediately have access to a client app, set up an identity provider chain. If you want users to access several orgs or sites with one set of credentials, set up SAML SSO between multiple orgs or sites. You can also set up SSO between two orgs with the Salesforce authentication provider, which authenticates users and authorizes access to protected data.
products:
  - Security
release: "264"
---
# Salesforce as Service Provider and Identity Provider for SSO

Depending on your authentication needs, you can create an identity provider chain, configure SAML single sign-on (SSO) across multiple orgs or Experience Cloud sites, or use the predefined Salesforce authentication provider. If you want users to log in to Salesforce from a third-party identity provider and immediately have access to a client app, set up an identity provider chain. If you want users to access several orgs or sites with one set of credentials, set up SAML SSO between multiple orgs or sites. You can also set up SSO between two orgs with the Salesforce authentication provider, which authenticates users and authorizes access to protected data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic
            and Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Federated Authentication is available in: all editions</p>
            <p>Delegated Authentication
              is available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>,
              <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong>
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

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_important.png)

Important Connected apps creation is restricted as of Spring ‘26. You can continue to use existing connected apps during and after Spring ‘26. However, we recommend using [external client apps](https://help.salesforce.com/s/articleView?id=xcloud.external_client_apps.htm&language=en_US) instead. If you must continue creating connected apps, contact Salesforce Support.

See [New connected apps can no longer be created in Spring ‘26](https://help.salesforce.com/s/articleView?id=005228017&type=1&language=en_US) for more details.

## Create an Identity Provider Chain

In an identity provider chain, Salesforce sits in the middle, linking a third-party identity provider with a client app. The third-party identity provider authenticates users for Salesforce, while Salesforce serves as the identity provider for the client app. Users can log in to the third-party identity provider and immediately access Salesforce and the client app. If they log in to the client app, they’re redirected via Salesforce to the third-party identity provider. You can chain identity providers with SAML or OpenID Connect exclusively. Or you can create a chain that implements two different authentication protocols.

For example, you want your users to log in to Google and then directly access Salesforce and your mobile customer service app. To create a SAML-only chain, define your org as a SAML service provider with Google as the identity provider. Then configure Salesforce as a SAML identity provider for your mobile customer service app, which acts as the service provider.

## Configure SAML SSO Between Multiple Orgs or Experience Cloud Sites

If your company deploys multiple Salesforce orgs or sites, you can configure an org or site as the identity provider for one or more service provider orgs or sites. With this SAML SSO solution, you save your users from managing multiple passwords.

For example, you manage several Salesforce orgs. You want your users to move between orgs without reauthenticating each time. So you configure one org as a SAML identity provider and set up the other orgs as service providers. When your users log in to the identity provider, they’re automatically authenticated for the service providers. They can access all orgs with a single, strong password.

## Configure SSO Between Orgs with the Salesforce Authentication Provider

Salesforce can act as an authentication provider for other orgs, so your users can log in to an org acting as the relying party with credentials from the authentication provider. With this configuration, the relying party also can access data in the authentication provider on behalf of the user. To set up this configuration, create a connected app in the authentication provider org. Then define the Salesforce authentication provider in the relying party org using information from the connected app.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note When you’re using authentication providers, the service provider is called the relying party. For more information, see [Single Sign-On Terminology](https://help.salesforce.com/s/articleView?id=xcloud.sso_terminology.htm&release=264.0.0&type=5 "Do you want to configure single sign-on (SSO) for your org? Get acquainted with some key terminology first.").

For example, you want your users to log in to two orgs with a single set of credentials. You also want to share information between orgs to enrich user profiles. You create a connected app in the authentication provider org and define the authentication provider in the relying party org. When the user logs in to the relying party, they’re redirected to the authentication provider. The authentication provider verifies the user’s identity and asks for access to the connected app. If the user authorizes access, they’re logged in to the relying party. The relying party can then access Salesforce data from the authentication provider.

See [Configure a Salesforce Authentication Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_sfdc.htm&release=264.0.0&type=5 "To set up single sign-on (SSO) between two Salesforce orgs, configure a Salesforce authentication provider. Your users can log in to one org, the relying party, by using credentials from an identity provider org.").

## Configuration Help

- **[Create an Identity Provider Chain](https://help.salesforce.com/s/articleView?id=xcloud.sso_chain_idps.htm&release=264.0.0&type=5)**  
    To simultaneously authenticate users for your Salesforce org and a third-party client app, create an identity provider chain. In this SSO configuration, a third party authenticates users for Salesforce, while Salesforce authenticates users for the client app. Users can log in to the third party and immediately access Salesforce and the client app. You can chain identity providers with SAML or OpenID Connect exclusively. Or, you can create a chain that implements two different authentication protocols.
- **[Configure SAML SSO Between Salesforce Orgs or Experience Cloud Sites](https://help.salesforce.com/s/articleView?id=xcloud.sso_between_multiple_orgs.htm&release=264.0.0&type=5)**  
    If your company deploys more than one Salesforce org or Experience Cloud site, set up SAML single sign-on (SSO) so users can easily move between them. In this SSO configuration, a single org or site acting as the identity provider authenticates users for one or more orgs or sites in the service provider role. Users can log in to all orgs or sites with a single set of credentials.