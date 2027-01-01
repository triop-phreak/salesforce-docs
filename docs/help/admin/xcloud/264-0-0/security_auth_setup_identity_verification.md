---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa7c7b5dfc9eee8a766162630b6c2553cf48a67dac17f16152034fb547b4c414
title: Define Identity Verification Settings for Your Orgs and Experience Cloud Sites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_auth_setup_identity_verification.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_auth_setup_identity_verification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 394fb321b97bc8bd36706fda355b14263ec8c60c9f1000ac22b8e396e0eb47c1
description: Define how and when users verify their identity for an entire org or Experience Cloud site.
products:
  - Security
release: "264"
---
# Define Identity Verification Settings for Your Orgs and Experience Cloud Sites

Define how and when users verify their identity for an entire org or Experience Cloud site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31270e50">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31270e50 ">To modify identity verification settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31270e50 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

When MFA is enforced in your org, these settings are automatically set and can't be changed.

- Let users verify their identity with a built-in authenticator (passkey) such as Touch ID or Windows Hello—automatically enabled.
- Let users verify their identity with a physical security key (passkey) such as U2F or WebAuthn— automatically enabled.
- Require identity verification during multi-factor authentication (MFA) registration—automatically enabled.
- Require multi-factor authentication (MFA) for all direct UI logins to your Salesforce org—automatically enabled.
- Show all permitted verification method options for MFA registration—automatically disabled, so that MFA registration begins with passkeys instead of showing users all verification methods. Users who don't have privileged permissions can still choose to log in with other verification methods, such as Salesforce Authenticator or one-time password generator apps—they just aren't the first options that users see.

In addition to these settings, you can send async email verifications to ensure that users are registered with a valid email address. See [Verify Email Addresses with Async Email](https://help.salesforce.com/s/articleView?id=xcloud.emailadmin_async_email_verification.htm&release=264.0.0&type=5 "Send email messages to internal and external users to ensure they’re registered with a valid email address that they own. Async email messages contain a verification link (URL). Users simply click the link to verify their email address. After verifying their email address, external users can log in with one-time password (OTP) via email (passwordless login).").

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Identity Verification**.
2. Customize the identity verification settings and save your changes.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31270e133">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31270e136">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d31270e133 ">Let Salesforce Authenticator automatically verify identities using
              geolocation</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31270e136 ">Allows Salesforce Authenticator to use the phone's location services to
              automatically verify a user's identity. If a user saves and automates a request, the
              app automatically approves future requests with matching factors. If some of the
              factors don't match the saved request, the user must respond to a push notification
              or enter a TOTP code.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d31270e133 ">Let Salesforce Authenticator automatically verify identities based on trusted
              IP addresses only</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31270e136 ">Allows Salesforce Authenticator to use trusted IP ranges to verify a user’s
              identity. When users are located within trusted IP address ranges, they aren't
              prompted to verify their identity. If users are outside the trusted IP address
              range, they're prompted to verify their identity.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d31270e133 ">Let users verify their identity with a built-in authenticator (passkey) such as
              Touch ID or Windows Hello</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31270e136 ">When MFA is enforced, this setting is automatically enabled and can't be
              disabled. Permits the use of a passkey (formerly known as a built-in authenticator)
              for multi-factor authentication (MFA) and identity verification. Users can verify
              their identity with a biometric reader such as a fingerprint, iris, or facial
              recognition scanner that's built into their device. Some built-in authenticators
              also let users enter a PIN or password.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d31270e133 ">Let users verify their identity with a physical security key (passkey) such as
              U2F or WebAuthn</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31270e136 ">When MFA is enforced, this setting is automatically enabled and can't be
              disabled. Permits the use of a U2F or WebAuthn security key for multi-factor
              authentication (MFA) and identity verification. Users insert their registered
              security key into the appropriate port to complete verification.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d31270e133 ">Let users verify their identity by text (SMS)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31270e136 ">
              <p>Available only for external users logging in to customer or partner Experience
                Cloud sites.</p>
              <p>Allows users to receive an identity verification code in a text
                message. Users must verify their phone number before they can receive identity
                verification codes by text. This setting is enabled by default for all orgs. A
                verification code is valid for 24 hours. If the code isn’t used during that time,
                you can generate a new verification code by reinitializing
                <code>initSelfRegistration</code>.
              </p>
              <p>For a list of supported countries,
                see <a href="https://help.salesforce.com/s/articleView?id=xcloud.security_auth_setup_identity_verification_sms_supported_countries.htm&amp;release=264.0.0&amp;type=5" title="These countries and regions are supported for SMS delivery in Salesforce orgs and Experience Cloud sites. For information about unsupported countries and regions, see our compliance documentation.">Countries Supported for SMS Identity Verification</a>.</p>
              <p style="margin-bottom:0;">To disable SMS
                as a method of verification, contact Salesforce support. The email method of
                identity verification can’t be disabled.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d31270e133 ">Prevent identity verification by email when other methods are
              registered</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31270e136 ">Allows users to get verification codes by email only if no other identity
              method has been verified. Other verification methods include Salesforce
              Authenticator, SMS, time-based one-time password (TOTP), and physical key (U2F).
              This setting is enabled by default for all orgs. A verification code is valid for 24
              hours. If the code isn’t used during that time, you can generate a new verification
              code by reinitializing <code>initSelfRegistration</code>.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d31270e133 ">Require multi-factor authentication (MFA) for all direct UI logins to your
              Salesforce org</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31270e136 ">When MFA is enforced in your org, this setting is automatically enabled and
              can't be disabled. Requires all users in your Salesforce org to provide an
              additional verification method when logging in directly to the UI with their
              username and password. </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d31270e133 ">Show all permitted verification method options for MFA registration</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31270e136 ">When MFA is enforced, this setting is automatically disabled and can't be
              enabled, so that MFA registration begins with passkeys. Non-privileged users can
              still choose to log in with other verification methods—they just aren't the first
              option shown.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d31270e133 ">Require identity verification during multi-factor authentication (MFA)
              registration</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31270e136 ">When MFA is enforced, this setting is automatically enabled and can't be
              disabled. Requires users to confirm their identity before adding an MFA verification
              method to their account. If this setting is disabled, users must log in again to add
              an MFA verification method.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d31270e133 ">Let users authenticate with a certificate</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31270e136 ">Enables certificate-based authentication to use PEM-encoded X.509 digital
              certificates to authenticate individual users to your org.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d31270e133 ">Check the revocation status of certificates</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31270e136 ">Checks certificate revocation status using the Online Certificate Status
              Protocol (OCSP) or a Certificate Revocation List (CRL). </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d31270e133 ">Require identity verification for email address changes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31270e136 ">
              <p>Requires users to log in again and confirm their identity before their email
                address change takes effect. Users verify their identity using a registered
                verification method, such as Salesforce Authenticator, SMS, or email. </p>
              <p style="margin-bottom:0;">If the
                user’s verification method is email, the verification code is sent to the user’s
                previously registered email address rather than the new email address.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d31270e133 ">Require email confirmations for email address changes (applies to users in
              Experience Builder sites)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31270e136 ">
              <p>Requires Experience Cloud site users to confirm that they own the new email
                address. When users change their email address, they receive a confirmation link at
                their new email address. After they click the link, their new email address takes
                effect. If an admin changes the site user's email address, the site user doesn't
                receive an email confirmation. Email confirmations are enabled by default for orgs
                created in Winter ’20 and later. For orgs created before Winter ’20, Salesforce
                recommends that you enable this option as a security precaution. This option doesn’t
                apply to employees. </p>
              <p>By default, site users also receive an email confirmation
                when they change their own username. If an admin changes the username of a site
                user, the site user doesn't receive an email confirmation. This feature allows
                admins to change usernames for site users without notifying them. However, if an
                admin changes an employee's username, the employee receives an email
                confirmation.</p>
              <p>As of the Spring '22 release, users are prompted to verify
                their unverified email addresses.</p>
              <p style="margin-bottom:0;">You can’t disable this setting by calling
                REST API via Apex. For more information, see this <a href="https://issues.salesforce.com/issue/a028c00000gAzBBAA0/" target="_blank">known issue</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d31270e133 ">Require security tokens for API logins from callouts (API version 31.0 and
              earlier)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31270e136 ">Requires the use of security tokens for API logins from callouts in API version
              31.0 and earlier. Examples are Apex callouts or callouts using the AJAX proxy. In
              API version 32.0 and later, security tokens are required by default.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d31270e133 ">Display a confirmation page during password reset</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31270e136 ">Displays an intermediate confirmation page to users after they click the
              password reset link that's sent to their email. The password reset link remains
              valid until the user clicks Reset Password on the confirmation page, or until it
              expires in 24 hours. This setting helps prevent users and email security tools from
              accidentally invalidating the password reset link. We recommend that you keep this
              setting enabled. If you disable this setting, the link becomes invalid when it's
              clicked or scanned. If a user clicks the link and doesn't complete the password
              reset, they must restart the process.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Session and Browser Security](https://help.salesforce.com/s/articleView?id=xcloud.security_session_browser_about.htm&release=264.0.0&type=5 "After users log in, their sessions and browser interactions become potential targets for attack. Configure session security settings, protect against clickjacking, and manage allowlists for external URLs and origins. Then review the cookies that Salesforce Platform uses to improve functionality and accelerate processing times.")