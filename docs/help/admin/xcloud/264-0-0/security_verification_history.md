---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 391217fbc30573cbb035bb25aaf33bcc55cc65cef9c56050cfa63739f7278c36
title: Monitor Identity Verification History
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_verification_history.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_verification_history.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c253df9324ea90473b5856851d4ba3936d39be966886f4a606aba9c1a1aff261
description: Use Identity Verification History to monitor and audit up to 20,000 records of your org users’ identity verification attempts from the past 6 months. For example, when a user successfully provides a time-based, one-time password (TOTP) as proof of identity during multi-factor authentication (MFA), that information is recorded in Identity Verification History.
products:
  - Security
release: "264"
---
# Monitor Identity Verification History

Use Identity Verification History to monitor and audit up to 20,000 records of your org users’ identity verification attempts from the past 6 months. For example, when a user successfully provides a time-based, one-time password (TOTP) as proof of identity during multi-factor authentication (MFA), that information is recorded in Identity Verification History.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

To access Identity Verification History, from [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Identity Verification History**. To view more information, such as the user’s approximate geographic location when verified, create a custom view, and add the columns that you want.

## Identity Verification Fields

The following fields are displayed by default.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:36.55717761557178%">
          <col style="width:63.44282238442822%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d36329e96">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d36329e99">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36329e96 ">Time</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36329e99 ">The date and time of the identity verification attempt, for example, <code>7/19/2025, 3:19:13 PM PDT.</code> The time zone is based on
              GMT.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36329e96 ">Verification Attempt</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36329e99 ">ID of the verification attempt. Verification can involve several attempts and
              use different verification methods. For example, in a user’s session, a user enters
              an invalid verification code (first attempt). The user then enters the correct code
              and successfully verifies identity (second attempt). Both attempts are part of a
              single verification and, therefore, have the same ID.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36329e96 ">Username</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36329e99 ">The username of the user challenged for identity verification.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36329e96 ">Activity Message</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36329e99 ">
              <p>The text the user sees on the page or in Salesforce Authenticator when prompted
                to verify identity. For example, if identity verification is required for a user’s
                login, the user sees “You’re trying to Log In to Salesforce.” In this case, the
                activity message is “Log In to Salesforce.” If the user activity is “Apex-defined
                activity,” the activity message can be a custom description passed by an Apex
                method. If the user is verifying identity using Salesforce Authenticator 2.0 or
                later, the custom description appears in the app and in Identity Verification
                History. If the custom description isn’t specified, Identity Verification History
                shows the name of the Apex method. </p>
              <p style="margin-bottom:0;">If the user attempted to access a connected
                app, but the app was renamed or deleted after the verification attempt, this field
                shows the original connected app name.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36329e96 ">Triggered By</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36329e99 ">
              <p>The identity verification security policy or setting.</p>
              <ul>
                <li>Apex method—Identity verification made by a verification Apex method.</li>
                <li>Device activation—Identity verification required for users logging in from an
                  unrecognized device or new IP address. This verification is part of Salesforce’s
                  risk-based authentication.</li>
                <li>Lightning Login enrollment—Identity verification required for users
                  enrolling in Lightning Login. This verification is triggered when the user
                  attempts to enroll. Users are eligible to enroll if they have the Lightning
                  Login User user permission and the org has enabled Allow Lightning Login in
                  Session Settings.</li>
                <li>High assurance session required—High assurance session required for resource
                  access. This verification is triggered when the user tries to access a resource,
                  such as a connected app, report, or dashboard, that requires a high-assurance
                  session level.</li>
                <li>Lightning Login login—Identity verification required for internal users
                  logging in via Lightning Login. This verification is triggered when the enrolled
                  user attempts to log in. Users are eligible to log in if they have the Lightning
                  Login User user permission and have successfully enrolled in Lightning Login.
                  Also, from Session Settings in Setup, Allow Lightning Login must be
                  enabled.</li>
                <li>Profile session level policy—Session security level required at login. This
                  verification is triggered by the Session security level required at login
                  setting on the user’s profile.</li>
                <li>Multi-factor authentication required—Multi-factor authentication (formerly
                  called two-factor authentication) required at login. This verification is
                  triggered by the Multi-Factor Authentication for User Interface Logins user
                  permission assigned to a custom profile. Or the user permission is included in a
                  permission set that is assigned to a user.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36329e96 ">Method</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36329e99 ">
              <p>The method by which the user attempted to verify identity in the verification event.</p>
              <ul>
                <li>Built-in authenticator—A built-in authenticator set up on the user’s device,
                  such as Touch ID or Windows Hello, generated the required credentials.</li>
                <li>Email message—Salesforce sent an email with a verification code to the address
                  associated with the user’s account.</li>
                <li>Lightning Login enrollment—Salesforce Authenticator sent a notification to the
                  user’s mobile device to enroll in Lightning Login.</li>
                <li>One-time password—An authenticator app generated a time-based, one-time
                  password (TOTP) on the user’s mobile device.</li>
                <li>Lightning Login login—Salesforce Authenticator sent a notification to the
                  user’s mobile device to approve login via Lightning Login.</li>
                <li>Salesforce Authenticator—Salesforce Authenticator sent a notification to the
                  user’s mobile device to verify account activity.</li>
                <li>Temporary verification code—A Salesforce admin or a user with the Manage
                  Multi-Factor Authentication in User Interface permission generated a temporary
                  verification code for the user.</li>
                <li>Text message—Salesforce sent a text message with a verification code to the
                  user’s mobile device. SMS messaging requires a Salesforce add-on license for
                  Identity Verification Credits.</li>
                <li>U2F security key—A U2F security key generated required credentials for the
                  user.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36329e96 ">Status</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36329e99 ">
              <p>The status of the identity verification attempt.</p>
              <ul>
                <li>Access denied—The user denied the approval request in the authenticator app,
                  such as Salesforce Authenticator.</li>
                <li>Access denied: Flagged by user—The user denied the approval request in the
                  authenticator app, such as Salesforce Authenticator, and also flagged the
                  approval request to report to an administrator.</li>
                <li>Failed: General error—An error caused by something other than an invalid
                  verification code, too many verification attempts, or authenticator app
                  connectivity.</li>
                <li>Failed: Invalid verification code—The user entered an invalid verification
                  code.</li>
                <li>Failed: Recoverable error—Salesforce can’t reach the authenticator app to
                  verify identity, but it continues to retry.</li>
                <li>Failed: Too many attempts—The user attempted to verify identity too many
                  times. For example, the user entered an invalid verification code
                  repeatedly.</li>
                <li>Succeeded—The user’s identity was verified.</li>
                <li>Succeeded: Automated response—Salesforce Authenticator approved the request
                  for access because the request came from a trusted location. After users enable
                  location services in Salesforce Authenticator, they can designate trusted
                  locations. When a user trusts a location for a particular activity, such as
                  logging in from a recognized device, that activity is approved from the trusted
                  location for as long as the location is trusted.</li>
                <li>User challenged; waiting for response—Salesforce challenged the user to verify
                  identity and is waiting for the user to respond or for Salesforce Authenticator
                  to send an automated response.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36329e96 ">Login Time</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36329e99 ">Time of the login attempt, in GMT time zone.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36329e96 ">Source IP</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36329e99 ">The IP address of the machine from which the user attempted the action that
              requires identity verification. For example, the IP address of the machine from
              where the user tried to log in or access reports. If it’s a non-login action that
              required verification, the IP address can be different from the address from where
              the user logged in. This address can be an IPv4 or IPv6 address.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36329e96 ">Location</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36329e99 ">The country where the user’s IP address is physically located. This value is
              not localized. Due to the nature of geolocation technology, the accuracy of
              geolocation fields (for example, country, city, postal code) can vary.</td>

          </tr>
        </tbody>
      </table>

You can display the following fields by creating a custom view. In the description, the IP address is the address of the machine from which the user attempted the action that requires identity verification. Due to the nature of geolocation technology, the accuracy of geolocation fields (for example, country, city, postal code) can vary.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:36.55717761557178%">
          <col style="width:63.44282238442822%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d36329e276">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d36329e279">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36329e276 ">City</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36329e279 ">The city where the user’s IP address is physically located. This value isn’t
              localized. </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36329e276 ">Connected App</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36329e279 ">The name and link to the connected app the user attempted to access. If the
              connected app was renamed since the user’s verification attempt, it shows the new
              name. If the connected app was deleted since the user’s verification attempt, it
              shows “Unavailable.”</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36329e276 ">Country</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36329e279 ">The country where the user’s IP address is physically located. This value isn’t
              localized.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36329e276 ">CountryIso</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36329e279 ">The ISO 3166 code for the country where the user’s IP address is physically
              located. For more information, see <a href="http://www.iso.org/iso/country_codes.htm" target="_blank">Country Codes - ISO 3166</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36329e276 ">Latitude</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36329e279 ">The latitude where the user’s IP address is physically located.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36329e276 ">Login Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36329e279 ">The type of login used to access the session.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36329e276 ">Longitude</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36329e279 ">The longitude where the user’s IP address is physically located.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36329e276 ">Postal Code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36329e279 ">The postal code where the user’s IP address is physically located. This value
              isn’t localized.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36329e276 ">Subdivision</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36329e279 ">The name of the subdivision where the user’s IP address is physically located.
              In the United States, this value is usually the state name (for example,
              Pennsylvania). This value isn’t localized.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36329e276 ">User Activity</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36329e279 ">
              <p>The action the user attempted that requires identity verification.</p>
              <ul>
                <li>Access a connected app—The user attempted to access a connected app.</li>
                <li>Access reports—The user attempted to access reports or dashboards.</li>
                <li>Apex-defined activity—The user attempted to access a Salesforce resource with
                  a verification Apex method.</li>
                <li>Export and print reports—The user attempted to export or print reports or
                  dashboards.</li>
                <li>Log in to Salesforce—The user attempted to log in.</li>
              </ul>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [See How Your Users Verify Their Identity](https://help.salesforce.com/s/articleView?id=xcloud.security_monitor_verification_methods.htm&release=264.0.0&type=5 "To see who's using which identity verification methods, customize a list view of your users or create an Identity Verification Methods report.Use custom reports to spot patterns in identity verification behavior for your org or Experience Cloud site.")