---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4d89d5ec4c9c5c29ffa7ba9c08275a7bee6ce8592d9c77d2967ca4fa615f28f8
title: Set Up an External Identity Provider to Encrypt SAML Assertions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sso_saml_sp_encrypt_assertions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sso_saml_sp_encrypt_assertions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4925536c4cebcda43e82d164325ada83a3b34a624e42f33ec3846ead98834cd1
description: When you configure Salesforce as the service provider in a SAML single sign-on (SSO) configuration, you can pick a saved certificate to decrypt inbound assertions from external identity providers. These instructions show you how to edit your SSO configuration so that your external identity provider can encrypt SAML assertions.
products:
  - Security
release: "264"
---
# Set Up an External Identity Provider to Encrypt SAML Assertions

When you configure Salesforce as the service provider in a SAML single sign-on (SSO) configuration, you can pick a saved certificate to decrypt inbound assertions from external identity providers. These instructions show you how to edit your SSO configuration so that your external identity provider can encrypt SAML assertions.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34121e97">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34121e97 ">To view the settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34121e97 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34121e97 ">To edit the settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34121e97 ">
              <p>Customize Application </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">Modify All Data</p>
            </td>

          </tr>
        </tbody>
      </table>

To save a certificate in Salesforce, see [Certificates and Keys](https://help.salesforce.com/s/articleView?id=xcloud.security_keys_about.htm&release=264.0.0&type=5 "Salesforce certificates and key pairs are used for signatures that verify a request is coming from your org. They’re used for authenticated SSL communications with an external website, or when using your Salesforce org as an Identity Provider. You only need to generate a Salesforce certificate and key pair if you're working with an external website that wants verification that a request is coming from a Salesforce organization.") in Salesforce Help.

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Single Sign-On Settings**.
2. Next to your SSO configuration, click **Edit**.
3. For Assertion Decryption Certificate, select the certificate that you want to use for encryption.
4. Verify that your SAML Identity Location from your original configuration is accurate. If not, select an option based on where your identity provider stores the user’s identifier, meaning their Salesforce `username` or `federationIdentifier`, in SAML assertions.
    - If the user’s identifier is in the `<Subject>` statement of the assertion, select **Identity is in the NameIdentifier element of the Subject statement**.
    - If the user’s identifier is in an `<AttributeValue>` in the assertion’s `<Attribute>`, select **Identity is in an Attribute element**.
5. If you selected **Identity is in an Attribute element**, fill out these fields.
    - Attribute Name—Enter the value of the `AttributeName` parameter specified in the `<Attribute>` element in your identity provider’s SAML assertions. This value matches the User ID.
    - Name ID Format—Enter the value of the `nameid-format` in your identity provider’s SAML assertions, such as `unspecified`, `emailAddress`, or `persistent`. For a list of all possible values, see the Name Identifier Format Identifiers section in the [Assertions and Protocols SAML 2.0 specification](http://docs.oasis-open.org/security/saml/v2.0/saml-core-2.0-os.pdf).
6. Save the settings.
    
    After you make these changes, the value for the Salesforce Login URL changes in your SAML configuration.
7. Copy your new Salesforce Login URL value.
8. Share the new Salesforce Login URL with your identity provider.
9. To help your identity provider encrypt assertions, share a copy of the certificate in the Assertion Decryption Certificate field.