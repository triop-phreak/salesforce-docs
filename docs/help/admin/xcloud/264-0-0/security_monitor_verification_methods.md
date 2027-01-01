---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2280ca3120c276f55374a4ee1a67d1d67ae80b62f154a611470d878fff93d992
title: See How Your Users Verify Their Identity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_monitor_verification_methods.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_monitor_verification_methods.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6de458059c42adc090484829b5a2bf923fd9b2c24c62734c6e99760efaf1bda3
description: To see who's using which identity verification methods, customize a list view of your users or create an Identity Verification Methods report.Use custom reports to spot patterns in identity verification behavior for your org or Experience Cloud site.
products:
  - Security
release: "264"
---
# See How Your Users Verify Their Identity

To see who's using which identity verification methods, customize a list view of your users or create an Identity Verification Methods report.Use custom reports to spot patterns in identity verification behavior for your org or Experience Cloud site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8973e77">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8973e77 ">To monitor user identity verification methods and to view and customize the
              Identity Verification Methods report:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8973e77 ">Manage multi-factor authentication in User Interface</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8973e77 ">To access the Identity Verifications Methods report from the Administrative
              Reports folder in Reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8973e77 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8973e77 ">To create custom reports and dashboards about identity verification
              history:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8973e77 ">Manage multi-factor authentication in API</td>

          </tr>
        </tbody>
      </table>

Use this information to track your users’ identity verification methods and the level of trust for those methods. For example, an admin or an end user can register a mobile number. Information about these methods is exposed in the Salesforce user interface, the API, identity services, and so on. Salesforce uses information about identity verification methods in various services, such as passwordless login.

To see identity verification methods in the Identity Verification Methods report:

1. From the App Launcher, enter Reports, and then select **Reports**.
2. Click **New Report**.
3. For the report type, select **Identity Verification Methods** from the Administrative Reports group.
4. Customize the report as needed.

For more insight into the identity verification history of your org or Experience Cloud site, create custom reports and dashboards. For example, create a report that shows the identity verification method registration by profile. Or create a dashboard with charts that show method registration and verification challenges by the org policy that triggered them. For more information, see [Reports and Dashboards](https://help.salesforce.com/s/articleView?id=analytics.analytics_overview.htm&language=en_US).

#### See Also

- [Multi-Factor Authentication for Salesforce Orgs](https://help.salesforce.com/s/articleView?id=xcloud.security_overview_2fa.htm&release=264.0.0&type=5 "Multi-factor authentication (MFA) is a secure authentication method that requires users to verify their identity with a second piece of evidence (or factor) in addition to their password. To protect users from security threats like phishing, credential stuffing, and account takeovers, Salesforce requires MFA for all logins to Salesforce products. MFA is both technically and contractually required. These requirements apply equally to direct logins with a Salesforce username and password and to logins via single sign-on (SSO). Salesforce provides MFA functionality for all Salesforce products.")
- [Delegate MFA Management Tasks for Salesforce Orgs](https://help.salesforce.com/s/articleView?id=xcloud.security_delegate_2fa_mgt_ui.htm&release=264.0.0&type=5 "Set up Salesforce admins, and trusted users who aren’t admins, to provide support for your org’s multi-factor authentication (MFA) implementation. For example, suppose you want your company’s Help Desk staff to assist admins by generating temporary verification codes for users who have lost or forgot their MFA verification methods. Assign the Manage Multi-Factor Authentication in User Interface user permission to all admins and anyone else who is supporting MFA, so they can generate codes and help end users with other MFA tasks.")

## Create or Edit Registered Identity Verification Method in a Users List View

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Users**.
2. Create or edit a view, and add one or more of these fields.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col style="width:23.364485981308412%">
                <col style="width:76.6355140186916%">
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8973e236">Field</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8973e239">description</th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d8973e236 ">Admin Trusted Mobile Number</td>

                  <td data-label="description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8973e239 ">
                    <p>Indicates whether the user has a mobile phone number that a Salesforce
                      admin added or the user self-registered. Salesforce can text a verification
                      code to that number if verifying identity for authenticator apps but not for
                      passwordless login. </p>
                    <p style="margin-bottom:0;">As a security measure, if users add or update a mobile
                      number in Advanced User Details, they must log in again to verify their
                      identity. As a result, unsaved changes in the app are lost. To disable this
                      security measure, contact Salesforce Support.</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d8973e236 ">Built-In Authenticator</td>

                  <td data-label="description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8973e239 ">Indicates whether the user has registered a built-in authenticator such
                    as Touch ID, Face ID, or Windows Hello. The user can verify identity with a
                    biometric reader, such as a fingerprint, iris, or facial recognition scanner
                    built into their device. Or in some cases, built-in authenticators confirm a
                    user’s identity with a PIN or password set up on their device.</td>

                </tr>
                <tr class="">
                  <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d8973e236 ">One-Time Password App</td>

                  <td data-label="description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8973e239 ">Indicates whether the user has connected an authenticator app that
                    generates temporary verification codes, also known as time-based one-time
                    passwords (TOTP). The user can verify identity by entering a code generated by
                    the app.</td>

                </tr>
                <tr class="">
                  <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d8973e236 ">Salesforce Authenticator</td>

                  <td data-label="description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8973e239 ">Indicates whether the user has connected to the Salesforce Authenticator
                    mobile app. The user can verify identity by approving a notification sent to
                    the app.</td>

                </tr>
                <tr class="">
                  <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d8973e236 ">Temporary Code</td>

                  <td data-label="description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8973e239 ">Indicates whether the user has a temporary verification code. Admins or
                    non-admin users with the Manage multi-factor authentication in User Interface
                    permission generate temporary codes and set when the code expires.</td>

                </tr>
                <tr class="">
                  <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d8973e236 ">U2F Security Key</td>

                  <td data-label="description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8973e239 ">Indicates whether the user has registered a U2F-compatible security key.
                    The user can verify identity by inserting the security key into a USB or
                    Lightning port.</td>

                </tr>
                <tr class="">
                  <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d8973e236 ">User Verified Email</td>

                  <td data-label="description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8973e239 ">Indicates whether the user's email address is verified. See <a href="https://help.salesforce.com/s/articleView?id=xcloud.security_user_email_verification.htm&amp;release=264.0.0&amp;type=5" title="Before Salesforce can send email on behalf of your users, domain-level and user-level verification is required. Salesforce admins verify the domains that you own, and users verify their email and return email addresses.">Enable Salesforce to Send Email</a> for more
                    information.</td>

                </tr>
                <tr class="">
                  <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d8973e236 ">User Verified Mobile Number</td>

                  <td data-label="description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8973e239 ">Indicates whether the user self-registered and verified a mobile phone
                    number. Salesforce can text a verification code to the user at that
                    number.</td>

                </tr>
              </tbody>
            </table>

You can also see a user's registered identity verification methods by using the [TwoFactorMethodsInfo object](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_twofactormethodsinfo.htm).