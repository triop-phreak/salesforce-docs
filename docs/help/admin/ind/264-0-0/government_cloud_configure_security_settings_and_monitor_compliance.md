---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a702a3f0ebf87a587c77984dc2164cd6454a154aefc76eea179452257d59a8e
title: Configure Security Settings and Monitor Compliance in Government Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/government_cloud_configure_security_settings_and_monitor_compliance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.government_cloud_configure_security_settings_and_monitor_compliance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24bc6e3ee03a9924dbfa01549f996aeb09920e9794cea7b9d50ef5e80bf4d3c7
description: Apply recommended password policies and session security settings to your Salesforce Government Cloud Plus org, then use Security Health Check and the Metadata API to validate your configuration, detect drift, and remediate deviations at scale.
products:
  - Government
  - Cross Cloud
release: "264"
---
# Configure Security Settings and Monitor Compliance in Government Cloud

Apply recommended password policies and session security settings to your Salesforce Government Cloud Plus org, then use Security Health Check and the Metadata API to validate your configuration, detect drift, and remediate deviations at scale.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Version</td><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">1.0</td></tr><tr class=""><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Last Updated</td><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">May 2026</td></tr></tbody></table>

**User Permissions Needed**

- To modify password policies and session settings: **Customize Application**
- To manage user security: **Manage Users**

These step-by-step procedures take you from initial hardening through ongoing automated governance.

1. Configure Recommended Password Policies
    1. From Setup, in the Quick Find box, enter Password Policies, then select **Password Policies** under Security.
    2. Apply the following recommended settings:
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:30%">
                  <col style="width:30%">
                  <col style="width:40%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4982e146">Field</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4982e149">Recommended Setting</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4982e152">Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e146 ">User passwords expire in</td>

                    <td data-label="Recommended Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e149 ">60 days</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e152 ">The length of time until user passwords expire
                      and must be changed.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e146 ">Enforce password history</td>

                    <td data-label="Recommended Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e149 ">24 passwords remembered</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e152 ">Save users' previous passwords so that they must
                      always reset their password to a new, unique
                      password. Password history is not saved until this
                      value is set.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e146 ">Minimum password length</td>

                    <td data-label="Recommended Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e149 ">15</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e152 ">The minimum number of characters required for a
                      password. When this value is set, existing users are
                      not affected until the next time they change their
                      passwords.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e146 ">Password complexity requirement</td>

                    <td data-label="Recommended Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e149 ">Must include numbers, uppercase and lowercase
                      letters, and special characters</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e152 ">
                      <p>The requirement for which types of characters
                        must be used in a user's password. Must mix numbers,
                        uppercase and lowercase letters, and special
                        characters — Requires at least one number, one
                        uppercase letter, one lowercase letter, and one of
                        the following characters: ! " # $ % &amp; ' ( ) * +
                        , - . / : ; &lt; = &gt; ? @ [ \ ] ^ _ ` { | } ~.
                      </p>
                      <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                        <div class="slds-media slds-media_responsive">
                          <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-government_cloud-264-0-0-production-enus/62ea8467-202f-463c-91f4-fd2de2bf9602/images/icon_note.png" alt="Note"></span></div>
                          <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Only the special characters listed meet the
                            requirement. Other symbol characters are not
                            considered special characters.</div>
                        </div>
                      </div>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e146 ">Password question requirement</td>

                    <td data-label="Recommended Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e149 ">Cannot contain password</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e152 ">The answer to the password hint question cannot
                      contain the password itself. The user's answer to
                      the password hint question is required.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e146 ">Maximum invalid login attempts</td>

                    <td data-label="Recommended Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e149 ">3</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e152 ">The number of login failures allowed for a user
                      before they become locked out.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e146 ">Lockout effective period</td>

                    <td data-label="Recommended Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e149 ">Forever (must be reset by admin)</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e152 ">
                      <p>The duration of the login lockout. </p>
                      <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                        <div class="slds-media slds-media_responsive">
                          <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-government_cloud-264-0-0-production-enus/62ea8467-202f-463c-91f4-fd2de2bf9602/images/icon_note.png" alt="Note"></span></div>
                          <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> If users
                            are locked out, they must wait until a user with
                            the "Reset User Passwords and Unlock Users"
                            permission can unlock them from
                            Setup.</div>
                        </div>
                      </div>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e146 ">Obscure secret answer for password resets</td>

                    <td data-label="Recommended Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e149 ">Checkbox selected</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e152 ">Hides answers to security questions as the user
                      types.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e146 ">Require a minimum 1 day password lifetime</td>

                    <td data-label="Recommended Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e149 ">Checkbox selected</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e152 ">When selected, a password cannot be changed more
                      than once in a 24-hour period.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e146 ">Allow use of setPassword() API for
                      self-resets</td>

                    <td data-label="Recommended Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e149 ">Checkbox deselected</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e152 ">When selected, apps can use the setPassword() API
                      to change the current user's password to a specific
                      value. Deselect this option for increased security.
                      When deselected, apps must use the
                      changeOwnPassword() API to prompt users to set their
                      password value. The changeOwnPassword() API verifies
                      the user's current password before allowing the
                      change.</td>

                  </tr>
                </tbody>
              </table>
    3. Click **Save**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-government_cloud-264-0-0-production-enus/62ea8467-202f-463c-91f4-fd2de2bf9602/images/icon_note.png)
        
        Note Password policy changes take effect at each user's next password change cycle, not immediately. Plan for a transition period when tightening requirements in an existing org.
2. Configure Recommended Session Security Settings
    1. From Setup, in the Quick Find box, enter Session Settings, then select **Session Settings** under Security.
    2. Apply the following recommended settings by section:
        
        **Session Timeout**
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:30%">
                  <col style="width:30%">
                  <col style="width:40%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4982e350">Field</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4982e353">Recommended Setting</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4982e356">Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e350 ">Timeout value</td>

                    <td data-label="Recommended Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e353 ">15 minutes</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e356 ">Length of time after which the system logs out
                      inactive users.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e350 ">Disable session timeout warning popup</td>

                    <td data-label="Recommended Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e353 ">Checkbox deselected</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e356 ">Determines whether the system prompts inactive
                      users with a timeout warning message. Users are
                      prompted 30 seconds before timeout as specified by
                      the Timeout value.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e350 ">Force logout on session timeout</td>

                    <td data-label="Recommended Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e353 ">Checkbox selected</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e356 ">
                      <p>Requires that when sessions time out for inactive
                        users, current sessions become invalid. The browser
                        refreshes and returns to the login page. To access
                        the Org, the user must log in again. </p>
                      <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                        <div class="slds-media slds-media_responsive">
                          <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-government_cloud-264-0-0-production-enus/62ea8467-202f-463c-91f4-fd2de2bf9602/images/icon_note.png" alt="Note"></span></div>
                          <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> When
                            using this setting, do not select Disable session
                            timeout warning popup.</div>
                        </div>
                      </div>
                    </td>

                  </tr>
                </tbody>
              </table>
        
        **Session Settings**
        
          
        | Field | Recommended Setting | Description |
        | --- | --- | --- |
        | Lock sessions to the IP address from which they originated | Checkbox selected | Determines whether user sessions are locked to the IP address from which the user logged in, helping to prevent unauthorized persons from hijacking a valid session. |
        | Lock sessions to the domain in which they were first used | Checkbox selected | Associates a current UI session for a user, such as a community user, with a specific domain. The setting helps prevent unauthorized use of the session ID in another domain. |
        | Terminate all of a user's sessions when an admin resets that user's password | Checkbox selected | This setting helps you mitigate security incidents such as stolen passwords and credential stuffing attacks. If you suspect that a user's password is compromised, you can reset that user's password and terminate all of their UI sessions at the same time. This setting also applies when you reset passwords for multiple users at once. |
        | Force relogin after Login-As-User | Checkbox selected | Determines whether an administrator who is logged in as another user is returned to their previous session after logging out as the secondary user. If the setting is enabled, an administrator must log in again to continue using Salesforce after logging out as the user. Otherwise, the administrator is returned to the original session after logging out as the user. |
        | Require HttpOnly attribute | Checkbox selected | Restricts session ID cookie access. A cookie with the HttpOnly attribute is not accessible via non-HTTP methods, such as calls from JavaScript. |
        | Use POST requests for cross-domain sessions | Checkbox selected | Sets the org to send session information using a POST request, instead of a GET request, for cross-domain exchanges. An example of a cross-domain exchange is when a user is using a Visualforce page. In this context, POST requests are more secure than GET requests because POST requests keep the session information in the body of the request. However, if this setting is enabled, embedded content from another domain sometimes does not display. |
        | Enforce login IP ranges on every request | Checkbox selected | Enforce IP addresses in Login IP Ranges for all Salesforce access requests. If you don't select this option, Login IP Ranges are enforced only when users log in. |
        | When embedding a Lightning application in a third-party site, use a session token instead of a session cookie. | To be determined by customer | This setting replaces the authentication cookie with a session token when a Lightning app is in a third-party context, such as Lightning Out. Browsers are restricting the use of third-party cookies. As a result, a Lightning app that uses third-party cookies must use a different approach to maintain the session identifier between the browser and the server. This setting is an alternative to requiring that users disable browser settings, such as Safari's Prevent cross-site tracking setting. |
        
        **Identity Verification**
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:30%">
                  <col style="width:30%">
                  <col style="width:40%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4982e554">Field</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4982e557">Recommended Setting</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4982e560">Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e554 ">Let Salesforce Authenticator automatically verify
                      identities using geolocation</td>

                    <td data-label="Recommended Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e557 ">To be determined by customer</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e560 ">Salesforce Authenticator uses the phone's
                      location services to verify the user's identity. If
                      users approve the location, they aren't prompted for
                      their identity when at that location. If the
                      location is not approved, or if users are outside
                      the trusted location, they're prompted to verify
                      their identity.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e554 ">Let Salesforce Authenticator automatically verify
                      identities based on trusted IP addresses
                      only</td>

                    <td data-label="Recommended Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e557 ">To be determined by customer</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e560 ">When users are located within trusted IP address
                      ranges, they aren't prompted to verify their
                      identity. If users are outside the trusted IP
                      address range, they're prompted to verify their
                      identity.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e554 ">Let users verify their identity with a built-in
                      authenticator such as Touch ID or Windows
                      Hello</td>

                    <td data-label="Recommended Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e557 ">To be determined by customer</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e560 ">Permits the use of a built-in authenticator for
                      multi-factor authentication (MFA) and identity
                      verification. Users can verify their identity with a
                      biometric reader such as a fingerprint, iris, or
                      facial recognition scanner that's built into their
                      device. Some built-in authenticators also let users
                      enter a PIN or password.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e554 ">Let users verify their identity with a physical
                      security key (U2F or WebAuthn)</td>

                    <td data-label="Recommended Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e557 ">To be determined by customer</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e560 ">Allows users to use a U2F security key for
                      two-factor authentication and identity verification.
                      Instead of using Salesforce Authenticator, a
                      one-time password generated by an authenticator app,
                      or one-time passwords sent by email or SMS, users
                      insert their registered U2F security key into a USB
                      port to complete verification.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e554 ">Let users verify their identity by text
                      (SMS)</td>

                    <td data-label="Recommended Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e557 ">Checkbox selected</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e560 ">Enable the SMS method for identity verification.
                      When enabled, users verify their identity with a
                      text message that Salesforce sends to their
                      phone.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e554 ">Prevent identity verification by email when other
                      methods are registered</td>

                    <td data-label="Recommended Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e557 ">Checkbox selected</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e560 ">Prevent identity verification by email for users
                      who have registered in other verification methods,
                      such as text (SMS) or Salesforce Authenticator. If
                      no other verification methods are configured, users
                      are verified by email.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e554 ">Require multi-factor authentication (MFA) for all
                      direct UI logins to your Salesforce org</td>

                    <td data-label="Recommended Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e557 ">Checkbox selected</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e560 ">Requires all users in your Salesforce org to
                      provide an additional verification method when
                      logging in directly to the UI with their username
                      and password. Users who are already enabled via the
                      Multi-Factor Authentication for User Interface
                      Logins user permission experience no change. The
                      Waive Multi-Factor Authentication for Exempt Users
                      user permission overrides this setting.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e554 ">Require security tokens for API logins from
                      callouts (API version 31.0 and earlier)</td>

                    <td data-label="Recommended Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e557 ">Checkbox selected</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e560 ">Requires the use of security tokens for API
                      logins from callouts in API version 31.0 and
                      earlier. Examples are Apex callouts or callouts
                      using the AJAX proxy. In API version 32.0 and later,
                      security tokens are required by default.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e554 ">Show all verification method registration options
                      instead of starting with Salesforce
                      Authenticator</td>

                    <td data-label="Recommended Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e557 ">To be determined by customer</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e560 ">By default, verification method registration
                      starts with a screen to register Salesforce
                      Authenticator. This setting changes the experience
                      so users can choose from a list of all supported
                      methods, including security keys and built-in
                      authenticators if you enabled them.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e554 ">Require identity verification during MFA
                      registration</td>

                    <td data-label="Recommended Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e557 ">Checkbox selected</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e560 ">Requires users to confirm their identities to add
                      a two-factor authentication method, such as
                      Salesforce Authenticator, instead of requiring a
                      relogin as before.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e554 ">Let users authenticate with a certificate</td>

                    <td data-label="Recommended Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e557 ">Checkbox selected</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e560 ">
                      <p>Enable certificate-based authentication to use
                        PEM-encoded X.509 digital certificates to
                        authenticate individual users to your org.
                      </p>
                      <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                        <div class="slds-media slds-media_responsive">
                          <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-government_cloud-264-0-0-production-enus/62ea8467-202f-463c-91f4-fd2de2bf9602/images/icon_note.png" alt="Note"></span></div>
                          <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> When using certificate-based authentication
                            as the only authenticator for a given user or
                            group of users, Salesforce will automatically
                            receive and process a digital certificate offered
                            by a web browser. If a user has unlocked the
                            digital certificate using a PIN, their browser may
                            cache and reuse this certificate to automatically
                            re-establish authenticated sessions even after a
                            session has been terminated through session time
                            out or user action, such as log out. As the
                            locking or unlocking of the digital certificate
                            happens solely within the client device,
                            Salesforce has no ability to access or change this
                            behavior.</div>
                        </div>
                      </div>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e554 ">Check the revocation status of
                      certificates</td>

                    <td data-label="Recommended Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e557 ">To be determined by customer</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e560 ">Checks certificate revocation status using the
                      Online Certificate Status Protocol (OCSP) or a
                      Certificate Revocation List (CRL).</td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e554 ">Require identity verification for email address
                      changes</td>

                    <td data-label="Recommended Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e557 ">Checkbox selected</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e560 ">Users verify their identity when they change
                      their email address. (Users verify that they are who
                      they say they are.)</td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e554 ">Require email confirmations for email address
                      changes (applies to users in Experience Builder
                      sites)</td>

                    <td data-label="Recommended Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e557 ">Checkbox selected</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e560 ">When users change their email address, they
                      receive an email at the new email address with a
                      link. After they click the link, their new email
                      address takes effect. (Users confirm that they own
                      this email address.)</td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e554 ">Display a confirmation page during password
                      reset</td>

                    <td data-label="Recommended Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e557 ">Checkbox selected</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e560 ">Displays an intermediate confirmation page to
                      users after they click the password reset link
                      that's sent to their email. The password reset link
                      remains valid until the user clicks Reset Password
                      on the confirmation page, or until it expires in 24
                      hours. This setting helps prevent users and email
                      security tools from accidentally invalidating the
                      password reset link. We recommend that you keep this
                      setting enabled. If you disable this setting, the
                      link becomes invalid when it's clicked or scanned.
                      If a user clicks the link and doesn't complete the
                      password reset, they must restart the
                      process.</td>

                  </tr>
                </tbody>
              </table>
        
        **Lightning Login**
        
          
        | Field | Recommended Setting | Description |
        | --- | --- | --- |
        | Allow Lightning Login | Checkbox deselected | Allows users to use Lightning Login for password-free Salesforce logins, relying on Salesforce Authenticator for identity verification. |
        | Allow only for users with the Lightning Login User permission | Checkbox deselected |   |
        
        **Clickjack Protection**
        
          
        | Field | Recommended Setting | Description |
        | --- | --- | --- |
        | Enable clickjack protection for Setup pages | Checkbox selected | Protects against clickjack attacks on setup Salesforce pages. Clickjacking is also known as a user interface redress attack. (Setup pages are available from the Setup menu.) |
        | Enable clickjack protection for non-Setup Salesforce pages | Checkbox selected | Protects against clickjack attacks on non-setup Salesforce pages. Clickjacking is also known as a user interface redress attack. Setup pages already include protection against clickjack attacks. (Setup pages are available from the Setup menu.) This setting is selected by default for all Orgs. |
        | Enable clickjack protection for customer Visualforce pages with standard headers | Checkbox selected | Salesforce is automatically protected against Cross-Site Request Forgery (CSRF) attacks. Your non-setup pages include a random string of characters in the URL parameters or as a hidden form field. With every GET and POST request, the application checks the validity of this string of characters. The application doesn't execute the command unless the value found matches the expected value. |
        | Enable clickjack protection for customer Visualforce pages with headers disabled | Checkbox selected |   |
        
        **Remaining Session Settings**
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:30%">
                  <col style="width:30%">
                  <col style="width:40%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4982e911">Field</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4982e914">Recommended Setting</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4982e917">Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e911 ">Enable CSRF protection on GET requests on
                      non-setup pages</td>

                    <td data-label="Recommended Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e914 ">Checkbox selected</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e917 ">Protects against Cross Site Request Forgery
                      (CSRF) attacks by modifying non-Setup pages.
                      Non-Setup pages include a random string of
                      characters in the URL parameters or as a hidden form
                      field. With every GET and POST request, the
                      application checks the validity of this string of
                      characters. The application doesn't execute the
                      command unless the value found matches the expected
                      value. This setting is selected by default for all
                      Orgs.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e911 ">Override Restriction on Accessing Email Templates
                      in Salesforce Classic Using Internet
                      Explorer</td>

                    <td data-label="Recommended Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e914 ">Checkbox deselected</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e917 ">Internet Explorer does not meet Salesforce's
                      required level of browser security protection. This
                      setting overrides a specific security restriction on
                      accessing email templates in Salesforce Classic from
                      Internet Explorer. Enabling this setting makes your
                      org vulnerable to malicious third-party attempts to
                      access your data.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e911 ">Enable Stricter Content Security Policy</td>

                    <td data-label="Recommended Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e914 ">Checkbox selected</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e917 ">The Lightning Component framework already uses
                      CSP, which is a W3C standard, to control the source
                      of content that can be loaded on a page. This
                      setting enables Stricter Content Security Policy
                      (CSP) which prohibits the use of 'unsafe-inline' to
                      mitigate the risk of cross-site scripting
                      attacks.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e911 ">Use security enhancements in API version</td>

                    <td data-label="Recommended Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e914 ">66.0</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e917 ">Lightning Locker enhances security with each API
                      update. To increase your org's security, we
                      recommend updating your custom components to comply
                      with the latest Locker enhancements. If you're
                      unable to update your components right away,
                      temporarily select an earlier, compatible API
                      version. This API setting only applies to Locker
                      features in your org.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e911 ">Use Lightning Web Security for Lightning web
                      components</td>

                    <td data-label="Recommended Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e914 ">To be determined by customer</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e917 ">Enable Lightning Web Security (LWS) instead of
                      Lightning Locker to protect Lightning web components
                      and Aura components.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e911 ">Enable Content Sniffing protection</td>

                    <td data-label="Recommended Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e914 ">Checkbox selected</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e917 ">Enabled by default and can't be disabled. This
                      setting helps prevent the execution of malicious
                      files (JavaScript, Style sheet) as dynamic content
                      by preventing the browser from inferring the MIME
                      type from the document content. To temporarily
                      disable this feature for issue remediation, contact
                      Salesforce Customer Support.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e911 ">Referrer URL Protection</td>

                    <td data-label="Recommended Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e914 ">Checkbox selected</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e917 ">To protect sensitive information in your URLs,
                      such as an org ID, enable the referrer-policy HTTP
                      header. When an action in Salesforce makes a request
                      to another URL, the website receiving that request
                      can see information about the origin.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e911 ">All redirections to…</td>

                    <td data-label="Recommended Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e914 ">All external URLs with the user's
                      permission</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e917 ">Specify whether users can connect from Salesforce
                      to untrusted external URLs. Specify the URLs that
                      you trust on the Trusted URLs for Redirects Setup
                      page.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e911 ">Cross-Origin Opener Policy (COOP)</td>

                    <td data-label="Recommended Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e914 ">To be determined by customer</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e917 ">
                      <p>When you enable Cross-Origin Opener Policy
                        (COOP), each top-level custom Visualforce page opens
                        in a new browsing context group. This process
                        prevents direct access between other browser tabs
                        and your Visualforce page and the page's content.
                        When you enable the Cross-Origin Embedder Policy
                        (COEP) setting, externally sourced embedded content
                        loads only when the origin explicitly states that
                        your page or domain can load its content. Embedded
                        content can include images, documents, and widgets.
                      </p>
                      <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                        <div class="slds-media slds-media_responsive">
                          <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-government_cloud-264-0-0-production-enus/62ea8467-202f-463c-91f4-fd2de2bf9602/images/icon_note.png" alt="Note"></span></div>
                          <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> To preserve your users' access to required
                            content, we recommend that you review the expected
                            behavior and test COOP and/or COEP in a sandbox
                            before you enable this feature in
                            production.</div>
                        </div>
                      </div>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e911 ">Cross-Origin Embedder Policy (COEP)</td>

                    <td data-label="Recommended Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e914 ">To be determined by customer</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e917 ">&nbsp;</td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e911 ">Apply CSP Directives for Less Common
                      Browsers</td>

                    <td data-label="Recommended Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e914 ">To be determined by customer</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e917 ">
                      <p>To help protect your users from clickjacking
                        attacks, include the Content-Security-Policy:
                        frame-ancestors HTTP header directive in the rare
                        cases when Salesforce can't identify whether the
                        requesting app or specialized browser supports the
                        directive. When this setting is enabled and the
                        header isn't supported, users can experience errors,
                        including disabled functionality. Before you enable
                        this setting in production, we highly recommend that
                        you test this change in a sandbox. </p>
                      <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                        <div class="slds-media slds-media_responsive">
                          <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-government_cloud-264-0-0-production-enus/62ea8467-202f-463c-91f4-fd2de2bf9602/images/icon_note.png" alt="Note"></span></div>
                          <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Although
                            this change can affect all customers, it can have
                            the most significant impact in orgs with a My
                            Domain login URL that ends in .my-salesforce.com
                            and in Government Cloud—Defense
                            orgs.</div>
                        </div>
                      </div>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e911 ">Browser Feature Permissions</td>

                    <td data-label="Recommended Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e914 ">To be determined by customer</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e917 ">Control whether browser features can be accessed
                      from the pages that Salesforce serves for this
                      org.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e911 ">Session Security Levels</td>

                    <td data-label="Recommended Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e914 ">To be determined by customer</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e917 ">You can restrict access to certain types of
                      resources based on the level of security associated
                      with the authentication method for the user's
                      current session. By default, each login method has
                      one of two security levels: Standard or High
                      Assurance. You can change the session security level
                      and define policies so that specified resources are
                      available only to users assigned a High Assurance
                      level.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e911 ">Logout URL</td>

                    <td data-label="Recommended Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e914 ">To be determined by customer</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e917 ">Redirects users to a specific page after they log
                      out of Salesforce, such as an authentication
                      provider's page or a custom-branded page. This URL
                      is used only if no logout URL is specified in the
                      identity provider, SAML single sign-on, or external
                      authentication provider settings. If no value is
                      specified for Logout URL, the default is
                      https://login.salesforce.com, unless MyDomain is
                      enabled. If My Domain is enabled, the default is
                      https://customdomain.my.salesforce.com.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e911 ">Store the redirect logout URL in your local
                      browser</td>

                    <td data-label="Recommended Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e914 ">To be determined by customer</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e917 ">Redirect all expired tabs in your browser to your
                      custom logout URL.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e911 ">Link expires in</td>

                    <td data-label="Recommended Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e914 ">1 day</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4982e917 ">Specifies how long the account verification link
                      in welcome emails to new users is valid. You can
                      select 1, 7, or 180 days. By default, account
                      verification links expire after 7 days. When you
                      update this setting, the change applies to links in
                      welcome emails that were already sent. For example,
                      you added a user and sent a welcome email two days
                      ago when links expired in seven days. If you update
                      the setting so that links expire in one day, the
                      link in the email you sent two days ago is no longer
                      valid.</td>

                  </tr>
                </tbody>
              </table>
3. Run Security Health Check
    1. Score your org against a baseline.
        
        System Administrators in a Salesforce Org can use Health Check to identify and fix potential vulnerabilities in the configuration of their security settings, all from a single page. A summary score shows how the customer's Org measures against a security baseline, including the Salesforce Baseline Standard or a custom baseline to meet various customer or industry specific requirements. Up to five custom baselines can be uploaded into a customer's Org to use instead of the Salesforce Baseline Standard.
    2. From Setup, in the Quick Find box, enter Health Check, then select **Health Check**.
    3. Review your summary score and the list of settings that fail, meet, or exceed the selected baseline.
    4. To remediate a failing setting directly from Health Check, click the setting name and follow the guided instructions.
    5. To create a custom baseline, start with the Salesforce Baseline Standard.
        
        1. To export the Salesforce Baseline Standard file, from the Baseline Controls menu, select **Export Baseline**.
        2. Edit the XML file with a text editor and save your changes.
        3. Adjust the risk categories to customize your scoring. The risk category affects your Health Check score. A setting in a higher risk category is weighted as more important than a lower one. Moving a setting to the Informational category removes it from the Health Check score calculation.
        4. To modify the setting values, follow the Custom Baseline File Requirements. You can't change some values, and some settings have restricted value options. Don't add or delete risk categories, setting names, or quotation marks. If you do, your import fails. In some security settings, a low value can be low risk, but in others, it can be high risk. For example, the lower your minimum password length value is, the riskier it is. But the lower your maximum invalid login attempts value is, the safer it is.
        5. To import a file, from the Baselines Controls menu, select **Import Baseline**.
        6. Name your custom baseline. Spaces and some special characters are allowed. If the name is SFDC recommended or Salesforce Baseline Standard, the file fails to import.
        7. Give your custom baseline a unique API name. You can use letters and numbers, but the name must begin with a letter. It can't contain spaces or special characters.
        8. Optionally, make your custom baseline the default baseline in Security Health Check.
4. Export and Manage Security Configuration Using the Metadata API
    
    For enterprise governance, use the Metadata API to programmatically export, audit, and deploy security configurations across your environments.
    
    1. Retrieve a machine-readable export of security settings.
        
        1. Set up the Salesforce CLI or a Metadata API client. See the [Metadata API Developer Guide](https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/api_meta.pdf).
        2. Use the retrieve() call to extract the following key metadata types:
            - **SecuritySettings** — Session Settings, Password Policies, Network Access
            - **PermissionSet** — User permissions and access settings
            - **NetworkAccess** — IP login range controls
            - **AiSettings** — Einstein AI and Agentforce governance settings
        3. Store the resulting XML files in a version control system (such as Git) to create an auditable, time-stamped history of your security configuration.
    2. Detect configuration drift.
        
        1. Run a new 'retrieve' to capture the current state of your org's security settings.
        2. Compare the output against your baseline XML files stored in version control.
        3. Review diffs to identify any settings that have changed from the approved baseline.
    3. Remediate a configuration deviation programmatically.
        
        1. Update the relevant XML configuration file to reflect the desired, compliant state.
        2. Use the 'deploy' call to push the corrected configuration back to your org.
        3. Run a new 'retrieve' and compare the output against your baseline to confirm the fix was applied correctly.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-government_cloud-264-0-0-production-enus/62ea8467-202f-463c-91f4-fd2de2bf9602/images/icon_note.png)
        
        Note Test all deploy operations in a sandbox before applying to production.
    4. Key metadata types for Government Cloud security:
        
         
        | Metadata Type | What It Controls |
        | --- | --- |
        | SecuritySettings | Session Settings, Password Policies, Network Access |
        | PermissionSet | Permissions and access settings assigned to users |
        | NetworkAccess | IP address ranges for user logins |
        | AiSettings | Einstein AI and Agentforce agent data interactions |
        
        Store retrieved XML files in a version control system such as Git to track configuration changes, detect security drift, and require peer review before deploying changes.
        
        For full technical specifications, see the [Metadata API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/).