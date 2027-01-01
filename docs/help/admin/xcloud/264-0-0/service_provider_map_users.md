---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce810b0b4ea67cd32d583150b81e0428a19e3eed2f055cc780eac8895c442cec
title: Map Salesforce Users to the SAML Service Provider
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/service_provider_map_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.service_provider_map_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a77a86a3dfa00a72e7c4725c94cbf2f2f87f8f5c298e8eeaeaad77a4f3444641
description: To ensure that your SAML service provider can recognize Salesforce users when they log in with single sign-on (SSO), update user information in Salesforce. Provide user identifiers that the service provider recognizes.
products:
  - Security
release: "264"
---
# Map Salesforce Users to the SAML Service Provider

To ensure that your SAML service provider can recognize Salesforce users when they log in with single sign-on (SSO), update user information in Salesforce. Provide user identifiers that the service provider recognizes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d83293e73">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83293e73 ">Define and modify identity providers and service providers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d83293e73 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Before you start, complete these steps.

- [Enable Salesforce as an identity provider](https://help.salesforce.com/s/articleView?id=xcloud.identity_provider_enable.htm&release=264.0.0&type=5 "You can configure Salesforce as a single sign-on (SSO) SAML identity provider to external service providers. When your org acts as a SAML identity provider, users can access multiple apps with a single login. To get started with this configuration, enable Salesforce as an identity provider and share configuration information with your service provider.").
- [Complete prerequisites for integrating service providers.](https://help.salesforce.com/s/articleView?id=xcloud.service_provider_prerequisites.htm&release=264.0.0&type=5 "Before integrating a service provider with Salesforce, enable your org as an identity provider and exchange SAML single sign-on (SSO) information with your service provider.")
- [Integrate your service provider as a SAML-enabled app](https://help.salesforce.com/s/articleView?id=xcloud.service_provider_define.htm&release=264.0.0&type=5 "To configure SAML single sign-on (SSO) with Salesforce as an identity provider, integrate a service provider by using the external client apps framework or the connected apps framework. With this SSO configuration, users log in to the service provider by using the same credentials that they use to log in to your Salesforce org or Experience Cloud site. To change your service provider details, edit your app. Control which users can access your app by managing profiles and permission sets.").

The identifier you use depends on which Subject Type the service provider expects in the SAML assertion. For example, if the Subject Type is Username, the service provider expects the user’s Salesforce username in the subject of the SAML assertion. Salesforce sends the username in the SAML assertion, and the service provider recognizes it and identifies the user. You specify the Subject Type when you integrate the service provider as a SAML-enabled app.

If the Subject Type is Federation ID, you must provide a Federation ID in the user’s Salesforce settings. By updating the Federation ID, you ensure that the service provider can recognize the user when Salesforce sends SAML assertions.

To map multiple users at a time, use SOAP API. For more information, see [SOAP API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_quickstart_intro.htm)

To map an individual user in your org to the service provider, complete these steps.

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Users**.
2. Find the user and click **Edit** next to their name.
3. Under Single Sign On Information, for Federation ID, enter an identifier that the service provider can recognize. For example, enter the username to be used to log into the service provider.
4. Save your changes.

#### See Also

- [SAML Single Sign-On Flows](https://help.salesforce.com/s/articleView?id=xcloud.identity_provider_about.htm&release=264.0.0&type=5 "When you set up single sign-on (SSO) with Security Assertion Markup Language (SAML), you can initiate login from the service provider or the identity provider. Service provider-initiated login and identity provider-initiated login use different flows, but both result in the user being logged in to the service provider.")