---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 189fdb0b8d233c46cd85ed9f64928b284c94217e3e10379ac955b2a45438520a
title: Identity Verification Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_identity_verification_concept_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_identity_verification_concept_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6c24e0d4251d14ae836200d2314827fe48d39521bc67c0308df5003b0ddc3b5
description: Identity verification is when a user provides evidence, called a verification method, to confirm they’re the true owner of an account. Users verify their identity to gain certain access privileges in Salesforce, such as logging in, activating a new device, or viewing a sensitive resource. Depending on the use case, identity verification is referred to as multi-factor authentication (MFA), device activation, or step-up authentication.
products:
  - Security
release: "264"
---
# Identity Verification Overview

Identity verification is when a user provides evidence, called a verification method, to confirm they’re the true owner of an account. Users verify their identity to gain certain access privileges in Salesforce, such as logging in, activating a new device, or viewing a sensitive resource. Depending on the use case, identity verification is referred to as multi-factor authentication (MFA), device activation, or step-up authentication.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

Review the three forms of identity verification.

- Multi-factor authentication (MFA)
    
    MFA is contractually required when accessing Salesforce products, whether through direct logins or single sign-on (SSO). To help customers satisfy this requirement, MFA is automatically enabled for direct logins to production orgs. With MFA, users must provide a verification method in addition to their Salesforce username and password.
- Device activation
    
    Users provide a verification method when logging in to Salesforce from an unrecognized device. Note that when MFA is enabled, device activation no longer applies because users must verify their identity regardless of whether their device is recognized.
- Step-up authentication
    
    Users provide a verification method when taking an action that requires raising their session security level. For example, a user with a standard session security level must verify their identity before accessing a resource that requires a high-assurance session security level. Note that MFA gives users a high-assurance session each time they log in, so if MFA is enabled, step-up authentication no longer applies. Learn more about [requiring high-assurance session security](https://help.salesforce.com/s/articleView?id=xcloud.security_auth_require_ha_session.htm&type=5&language=en_US).

See which verification methods can be used for MFA, device activation, and step-up authentication.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:20%">
        <col style="width:20%">
        <col style="width:20%">
        <col style="width:20%">
        <col style="width:20%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55543e85">Verification Method</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55543e88">Description</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d55543e91">Multi-Factor Authentication</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d55543e94">Device Activation</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d55543e97">Step-Up Authentication</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Verification Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d55543e85 ">Salesforce Authenticator</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55543e88 ">A mobile app that sends a user push notifications or generates time-based one-time
            passwords (TOTP).</td>

          <td data-label="Multi-Factor Authentication" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d55543e91 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Device Activation" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d55543e94 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Step-Up Authentication" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d55543e97 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

        </tr>
        <tr class="">
          <td data-label="Verification Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d55543e85 ">Built-In Authenticator</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55543e88 ">
            <p>A biometric reader that’s built into a user’s device.</p>
            <p style="margin-bottom:0;"><em>*You can enable or disable
                this method in Identity Verification Setup.</em></p>
          </td>

          <td data-label="Multi-Factor Authentication" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d55543e91 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Device Activation" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d55543e94 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Step-Up Authentication" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d55543e97 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

        </tr>
        <tr class="">
          <td data-label="Verification Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d55543e85 ">U2F or WebAuthn Security Key</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55543e88 ">
            <p>A physical security key that a user inserts into their device.</p>
            <p style="margin-bottom:0;"><em>*You can enable or
                disable this method in Identity Verification Setup.</em></p>
          </td>

          <td data-label="Multi-Factor Authentication" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d55543e91 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Device Activation" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d55543e94 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Step-Up Authentication" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d55543e97 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

        </tr>
        <tr class="">
          <td data-label="Verification Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d55543e85 ">Time-Based One-Time Password Generator App</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55543e88 ">A third-party app that generates time-based one-time passwords (TOTP).</td>

          <td data-label="Multi-Factor Authentication" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d55543e91 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Device Activation" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d55543e94 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Step-Up Authentication" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d55543e97 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

        </tr>
        <tr class="">
          <td data-label="Verification Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d55543e85 ">Temporary Verification Code</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55543e88 ">A temporary verification code that you generate and give to a user. </td>

          <td data-label="Multi-Factor Authentication" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d55543e91 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Device Activation" class="slds-cell-wrap" style="vertical-align:top;" headers="d55543e94 ">&nbsp;</td>

          <td data-label="Step-Up Authentication" class="slds-cell-wrap" style="vertical-align:top;" headers="d55543e97 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Verification Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d55543e85 ">SMS One-Time Passcode</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55543e88 ">A temporary verification code sent to a user via text (SMS).</td>

          <td data-label="Multi-Factor Authentication" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d55543e91 ">Available as an MFA method for external users only</td>

          <td data-label="Device Activation" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d55543e94 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Step-Up Authentication" class="slds-cell-wrap" style="vertical-align:top;" headers="d55543e97 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Verification Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d55543e85 ">Email Verification Link</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55543e88 ">A verification link sent to a user via email.</td>

          <td data-label="Multi-Factor Authentication" class="slds-cell-wrap" style="vertical-align:top;" headers="d55543e91 ">&nbsp;</td>

          <td data-label="Device Activation" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d55543e94 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Step-Up Authentication" class="slds-cell-wrap" style="vertical-align:top;" headers="d55543e97 ">&nbsp;</td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Define Identity Verification Settings for Your Orgs and Experience Cloud Sites](https://help.salesforce.com/s/articleView?id=xcloud.security_auth_setup_identity_verification.htm&release=264.0.0&type=5 "Define how and when users verify their identity for an entire org or Experience Cloud site.")
- [_Knowledge Article_: Salesforce MFA FAQ](https://help.salesforce.com/s/articleView?id=005321561&type=1&language=en_US)