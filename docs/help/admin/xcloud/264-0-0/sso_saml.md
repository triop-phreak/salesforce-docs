---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8fc95e55ff66e598f8d12eff2a8da613cd1c439a80f36b63a3270cf37efa984
title: Configure SSO with Salesforce as a SAML Service Provider
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sso_saml.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sso_saml.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7fb73f679f5857173bb79752a75fd58963f6e804d24b219879d5b9b2228c2e1d
description: Configure your Salesforce org or Experience Cloud site as a service provider with SAML single sign-on (SSO). With this SAML configuration, your users can log in to Salesforce with credentials from an external identity provider.
products:
  - Security
release: "264"
---
# Configure SSO with Salesforce as a SAML Service Provider

Configure your Salesforce org or Experience Cloud site as a service provider with SAML single sign-on (SSO). With this SAML configuration, your users can log in to Salesforce with credentials from an external identity provider.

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
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d54846e97">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54846e97 ">To view the settings:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54846e97 ">View Setup and Configuration</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54846e97 ">To edit the settings:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54846e97 ">
            <p>Customize Application </p>
            <p style="margin-bottom:0;">AND</p>
            <p style="margin-bottom:0;">Modify All Data</p>
          </td>

        </tr>
      </tbody>
    </table>

To configure Salesforce as a SAML service provider, complete these high-level steps.

- **[Step 1: Gather Information from Your Identity Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_saml_idp_prereqs.htm&release=264.0.0&type=5)**  
    During a SAML single sign-on (SSO) flow where you use Salesforce as a service provider, your identity provider sends a SAML response to Salesforce, which Salesforce then validates. To make sure that Salesforce can recognize and validate the SAML response, gather SAML information from your identity provider so that you can share it with Salesforce.
- **[Step 2: Create a SAML Single Sign-On Setting in Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.sso_service_provider_configuration.htm&release=264.0.0&type=5)**  
    For SAML configurations where your org or Experience Cloud site acts as a service provider, create a SAML single sign-on (SSO) setting with the information from your identity provider.
- **[Step 3: Share Your SAML SSO Configuration with Your Identity Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_saml_sp_endpoints.htm&release=264.0.0&type=5)**  
    After setting up your org or Experience Cloud site as a SAML single sign-on (SSO) service provider, share configuration details, including SAML endpoints, with your identity provider.
- **[Step 4: Add Single Sign-On Providers to the Login Page and Test the SSO Connection](https://help.salesforce.com/s/articleView?id=xcloud.sso_sp_test_connection.htm&release=264.0.0&type=5)**  
    After you configure Salesforce as a SAML service provider, add the identity provider to your login page so that users can easily access it. Then, to confirm that users can successfully log in, test your SSO connection.

#### See Also

- [View and Edit Single Sign-On Settings](https://help.salesforce.com/s/articleView?id=xcloud.sso_saml_detail.htm&release=264.0.0&type=5 "After you configure your Salesforce org to use SAML, you can manage the SAML configuration from the Single Sign-On Settings page.")
- [SAML SSO with Salesforce as the Service Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_saml_setting_up.htm&release=264.0.0&type=5 "SAML is an open-standard authentication protocol that Salesforce uses for single sign-on (SSO) into a Salesforce org from a third-party identity provider. You can also use SAML to automatically create user accounts with Just-in-Time (JIT) user provisioning.")
- [FAQs for Single Sign-On](https://help.salesforce.com/s/articleView?id=xcloud.sso_tips.htm&release=264.0.0&type=5 "Review these frequently asked questions (FAQs) to help you implement and troubleshoot single sign-on (SSO).")
- [Troubleshoot SAML Assertion Errors](https://help.salesforce.com/s/articleView?id=xcloud.sso_saml_validation.htm&release=264.0.0&type=5 "Use the SAML Assertion Validator to troubleshoot single sign-on (SSO) login problems and identify errors in SAML assertions sent by your identity provider.")
- [Certificates and Keys](https://help.salesforce.com/s/articleView?id=xcloud.security_keys_about.htm&release=264.0.0&type=5 "Salesforce certificates and key pairs are used for signatures that verify a request is coming from your org. They’re used for authenticated SSL communications with an external website, or when using your Salesforce org as an Identity Provider. You only need to generate a Salesforce certificate and key pair if you're working with an external website that wants verification that a request is coming from a Salesforce organization.")