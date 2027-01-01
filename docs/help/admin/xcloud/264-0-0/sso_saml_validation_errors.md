---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 761d8ce890bd8ff98c8305a04779c7c147997bf0dbe43d9e0ec93159e7a1e0b5
title: SAML Login Errors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sso_saml_validation_errors.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sso_saml_validation_errors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1fae693f799e1a24d25547a8f7f8a079834b94c914ebfabaa9133c0bdbd0d96e
description: If users have trouble accessing your org with single sign-on (SSO), use the login history to determine whether it’s a SAML assertion error or a configuration problem. If it’s an assertion-related error, identify specific assertion problems with the SAML Assertion Validator. Work with your identity provider to ensure that the SAML assertion and your SSO configuration are valid.
products:
  - Security
release: "264"
---
# SAML Login Errors

If users have trouble accessing your org with single sign-on (SSO), use the login history to determine whether it’s a SAML assertion error or a configuration problem. If it’s an assertion-related error, identify specific assertion problems with the SAML Assertion Validator. Work with your identity provider to ensure that the SAML assertion and your SSO configuration are valid.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37453e99">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37453e99 ">To view the settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37453e99 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37453e99 ">To edit the settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37453e99 ">
              <p>Customize Application </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">Modify All Data</p>
            </td>

          </tr>
        </tbody>
      </table>

## Login History

[Use the login history](https://help.salesforce.com/s/articleView?id=xcloud.sso_saml_login_history.htm&release=264.0.0&type=5 "When users fail to log in to your org with single sign-on (SSO), search the login history to find out why. For example, see if a login failure is related to the SAML assertion or to your Salesforce configuration.") to determine whether a login error is related to the SAML assertion or to your SSO configuration.

If you see any of these errors in the login history, use the [SAML Assertion Validator](https://help.salesforce.com/s/articleView?id=xcloud.sso_saml_validation.htm&release=264.0.0&type=5 "Use the SAML Assertion Validator to troubleshoot single sign-on (SSO) login problems and identify errors in SAML assertions sent by your identity provider.") to find the specific error in the assertion.

Assertion Expired

The timestamp on the assertion is too old.

Assertion Invalid

Something is wrong with the assertion, like a missing <Subject> element.

Audience Invalid

The value specified in `<Audience>` doesn’t match the Entity ID that you specified during SSO configuration.

If you see any of these errors in the login history, check your SSO settings for a configuration problem. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Single Sign-On Settings**. Get a sample SAML assertion from your identity provider, and confirm that you have the right information in your configuration. If your configuration is correct, run the sample assertion through the SAML Assertion Validator.

Configuration Error/Perm Disabled

Something is wrong with your SAML configuration in Salesforce. For example, the certificate that you uploaded is corrupt, or you disabled SAML in your org’s Single Sign-On Settings.

Issuer Mismatched

Check that the issuer specified in your configuration matches the issuer in the assertion.

Recipient Mismatched

Check that the recipient specified in your configuration matches the recipient in the assertion.

Replay Detected

Every assertion has a unique ID. This error means that Salesforce detected a repeat assertion ID.

Signature Invalid

The certificate that you uploaded during configuration failed to validate the signature in the assertion. Work with your identity provider to confirm that you have the right certificate.

Subject Confirmation Error

Check that the <Subject> specified in your configuration matches the <Subject> in the assertion.

## SAML Assertion Validator

When you run the [SAML Assertion Validator](https://help.salesforce.com/s/articleView?id=xcloud.sso_saml_validation.htm&release=264.0.0&type=5 "Use the SAML Assertion Validator to troubleshoot single sign-on (SSO) login problems and identify errors in SAML assertions sent by your identity provider."), it checks the assertion against Salesforce’s validity requirements and tells you whether the assertion met each requirement. Salesforce imposes these validity requirements on assertions, shown here in the order that they appear on the results page.

Status

The status field in the SAML response must indicate success.

Authentication Statement

The identity provider must include an `<AuthenticationStatement>` in the assertion.

Conditions Statement

Some assertions use a `<Conditions>` statement to constrain the time period when the assertion is valid, called the validity period. If the assertion contains a `<Conditions>` statement with a timestamp, the timestamp must be valid.

Timestamps

The identity provider generates a timestamp to indicate when it sent the assertion. Salesforce must receive the assertion from your identity provider within 5 minutes of the timestamp, plus or minus 3 minutes. In practice, this constraint means Salesforce can receive the assertion up to 8 minutes after the timestamp or 3 minutes before it. If the assertion specifies a shorter validity period, the validator checks this requirement too. The `NotBefore` and `NotOnOrAfter` constraints must also be defined and valid.

Attribute

If you set your Salesforce configuration to Identity is in an Attribute element, the assertion from the identity provider must contain an `<AttributeStatement>`.

Only `<AttributeName>` is required.

Format

The `Format` attribute of an `<Issuer>` statement must be set to "urn:oasis:names:tc:SAML:2.0:nameid-format:entity" or not set at all.

For example:

```
<saml:Issuer Format="urn:oasis:names:tc:SAML:2.0:nameid-format:entity">https://www.salesforce.com</saml:Issuer>  
```

This example is also valid:

```
<saml:Issuer >https://www.salesforce.com</saml:Issuer>
```

Issuer

The issuer specified in the assertion must match the issuer you specified when you configured Salesforce.

Subject

The subject of the assertion must be either the Salesforce username or the Federation ID of the user.

Audience

The assertion must contain an `<Audience>` value that matches the Entity ID you specified in your configuration. The default value is `https://saml.salesforce.com`.

Recipient

The assertion must contain a recipient that matches either the Salesforce login URL you specified in the Salesforce configuration or the OAuth 2.0 token endpoint.

Signature

The assertion must include a valid signature. The signature must be created using the private key associated with the certificate you uploaded when you configured SSO. We recommend that your identity provider signs the response body and the assertion. During SSO, when Salesforce receives the SAML response, it first looks for a signature in the response body. If the response body has a valid signature, the assertion is considered to have a valid signature. If the signature in the response body is missing or invalid, Salesforce looks for a signature in the assertion itself.

Site URL Attribute

Valid values are:

- Not Provided
- Checked
- Site URL is invalid
- HTTPS is required for Site URL
- The specified Site is inactive or has exceeded its page limit

Portal and Organization ID

Optional. For SAML login into a portal, the recipient and organization ID in the assertion must match the recipient and organization ID specified in your SSO configuration.

Session Security Level

Optional. Session security level describes how secure a user session is. If you configured session security settings, the session security level in the assertion must match your configuration.

#### See Also

- [SAML SSO with Salesforce as the Service Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_saml_setting_up.htm&release=264.0.0&type=5 "SAML is an open-standard authentication protocol that Salesforce uses for single sign-on (SSO) into a Salesforce org from a third-party identity provider. You can also use SAML to automatically create user accounts with Just-in-Time (JIT) user provisioning.")