---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f2914ba8d7011b1545e540b81c4f2336fa70b7ac09e0abb498ee6f9f5910f61
title: "Step 1: Gather Information from Your Identity Provider"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sso_saml_idp_prereqs.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sso_saml_idp_prereqs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 356aa25b6a9b791878615d8da2f30b1d42de22733083d3bdc6bc2559e3a9bb5c
description: During a SAML single sign-on (SSO) flow where you use Salesforce as a service provider, your identity provider sends a SAML response to Salesforce, which Salesforce then validates. To make sure that Salesforce can recognize and validate the SAML response, gather SAML information from your identity provider so that you can share it with Salesforce.
products:
  - Security
release: "264"
---
# Step 1: Gather Information from Your Identity Provider

During a SAML single sign-on (SSO) flow where you use Salesforce as a service provider, your identity provider sends a SAML response to Salesforce, which Salesforce then validates. To make sure that Salesforce can recognize and validate the SAML response, gather SAML information from your identity provider so that you can share it with Salesforce.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d95413e99">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d95413e99 ">To view the settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d95413e99 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d95413e99 ">To edit the settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d95413e99 ">
              <p>Customize Application </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">Modify All Data</p>
            </td>

          </tr>
        </tbody>
      </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_tip.png)

Tip To set up SSO, on the Single Sign-On Settings page, import SAML 2.0 settings from an XML file or from a URL pointing to the file. Get the XML file from your identity provider.

For more information about how SAML SSO works, see [SAML Single Sign-On Flows](https://help.salesforce.com/s/articleView?id=xcloud.identity_provider_about.htm&release=264.0.0&type=5 "When you set up single sign-on (SSO) with Security Assertion Markup Language (SAML), you can initiate login from the service provider or the identity provider. Service provider-initiated login and identity provider-initiated login use different flows, but both result in the user being logged in to the service provider.").

1. Gather SAML configuration information from your identity provider as appropriate. This list includes an identifier and several SAML assertion parameters. Some identity providers give you all these parameters, and others give you a subset of this list.
    
    - The unique identifier of the identity provider, known as the issuer ID
    - The SAML user ID type
    - The SAML user ID location
    - Attribute Name
    - Attribute URI
    - Name ID format
    
    Attribute Name, Attribute URI, and Name ID format are only necessary if the SAML User ID location is in an `Attribute` element, and not in the `NameIdentifier` element of a `Subject` statement. For more information, see [Step 2: Create a SAML Single Sign-On Setting in Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.sso_service_provider_configuration.htm&release=264.0.0&type=5 "For SAML configurations where your org or Experience Cloud site acts as a service provider, create a SAML single sign-on (SSO) setting with the information from your identity provider.").
    
    Salesforce requires the identity provider to sign either the response body or the assertion, but it’s not necessary to sign both. Salesforce first validates the signature in the response body. If the signature is missing or invalid, Salesforce then validates the signature in the assertion.
2. Get your identity provider’s authentication certificate. Store it where you can access it from your browser. You upload it to Salesforce when you configure SAML settings.
3. If you have a Request Signing Certificate that you want to use, upload it to Salesforce. See [Certificates and Keys](https://help.salesforce.com/s/articleView?id=xcloud.security_keys_about.htm&release=264.0.0&type=5 "Salesforce certificates and key pairs are used for signatures that verify a request is coming from your org. They’re used for authenticated SSL communications with an external website, or when using your Salesforce org as an Identity Provider. You only need to generate a Salesforce certificate and key pair if you're working with an external website that wants verification that a request is coming from a Salesforce organization.") in Salesforce Help.

Next, use this information to [Step 2: Create a SAML Single Sign-On Setting in Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.sso_service_provider_configuration.htm&release=264.0.0&type=5 "For SAML configurations where your org or Experience Cloud site acts as a service provider, create a SAML single sign-on (SSO) setting with the information from your identity provider.").

#### See Also

- [SAML SSO with Salesforce as the Service Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_saml_setting_up.htm&release=264.0.0&type=5 "SAML is an open-standard authentication protocol that Salesforce uses for single sign-on (SSO) into a Salesforce org from a third-party identity provider. You can also use SAML to automatically create user accounts with Just-in-Time (JIT) user provisioning.")