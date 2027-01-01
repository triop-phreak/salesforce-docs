---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 915bf0bcb283ca091eddd0b30e484d91a0ef2ecfa3cf3c8529a2a3ed792b71a5
title: User Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/user_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.user_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 659be34a071676402c9fa087d606ccfa5ac3bc4424d0666362bff2811f68a816
description: The fields that comprise the Personal Information and other personal settings pages describe a user.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# User Fields

The fields that comprise the Personal Information and other personal settings pages describe a user.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td></tr></tbody></table>

The visibility of fields depends on page layouts, user permissions, your org’s permissions, and your Salesforce edition.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d51267e60">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d51267e63">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">Accessibility Mode</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">When selected, enables a user interface mode designed for visually impaired
              users.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">Active</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">Administrative checkbox that enables or disables user login to the
              service.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">Address</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">Street address for user. Up to 255 characters are allowed in this
              field.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname" id="user_fields__UserAlias"><a name="user_fields__UserAlias"><!-- --></a>Alias</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">Short name to identify the user on list pages, reports, and other pages where
              the entire name doesn’t fit. Up to 8 characters are allowed in this field.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">Allow Forecasting</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">Indicates whether the user can use forecasts.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">Api Token</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">Indicates whether an API token has been reset. If issues occur, Salesforce uses
              this field to help you troubleshoot issues related to API tokens.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">App Registration: One-Time Password Authenticator</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">
              <p>When connected, the user can verify their identity with a code from a
                third-party authenticator app, such as Google Authenticator, Microsoft
                Authenticator, or Authy. For example, the user enters a code from the app when
                logging in from an IP address outside the company’s trusted IP range. This type of
                verification code is sometimes called a time-based one-time password, or
                TOTP.</p>
              <p>Users with Multi-Factor Authentication for User Interface Logins
                permission must provide two authentication factors when logging in to Salesforce
                through the user interface: their username and password, followed by a separate
                verification method. A current verification code generated by an authenticator app
                counts as a verification method.</p>
              <p style="margin-bottom:0;">If the user has Multi-Factor Authentication
                for API Logins permission and connects an authenticator app, the user enters the
                current code from the app to access the service. The user doesn’t enter the
                standard security token.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">App Registration: Salesforce Authenticator</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">
              <p>When connected, the user can verify their identity by responding to a push
                notification with the Salesforce Authenticator mobile app, version 2 or later. For
                example, the user approves a notification when logging in from an IP address outside
                the company’s trusted IP network. If the user sets a trusted location in the app and
                is allowed to use location-based automated verifications, Salesforce Authenticator
                can automatically verify the user’s identity from that trusted location. Users can
                connect both Salesforce Authenticator and another authenticator app to the same
                Salesforce account.</p>
              <p>When connected, the user can also verify identity with a code
                from Salesforce Authenticator. For example, the user enters a code from the app
                when logging in from an IP address outside the company’s trusted IP network. This
                type of verification code is sometimes called a time-based one-time password, or
                TOTP.</p>
              <p>Users with Multi-Factor Authentication for User Interface Logins
                permission must provide two authentication factors when logging in to Salesforce
                through the user interface: their username and password, followed by a separate
                verification method. A manual or automated response to a notification from
                Salesforce Authenticator counts as a verification method.</p>
              <p style="margin-bottom:0;">If the user has
                Multi-Factor Authentication for API Logins permission and connects Salesforce
                Authenticator, the user enters the current code from the app to access the
                service. The user doesn’t enter the standard security token.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">Call Center</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">The name of the call center to which this user is assigned.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">Checkout Enabled</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">
              <p>Indicates whether the user is notified by email when the user’s Checkout
                account is activated and available for login.</p>
              <p style="margin-bottom:0;">Enabling this option requires the
                Manage Billing permission.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname" id="user_fields__CityLabel"><a name="user_fields__CityLabel"><!-- --></a>City</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">City portion of user’s address. Up to 40 characters are allowed in this
              field.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname" id="user_fields__ColorBlindPalette"><a name="user_fields__ColorBlindPalette"><!-- --></a>Color-Blind Palette on Charts</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">Indicates whether the option to set an alternate color palette for charts has
              been enabled. The alternate palette has been optimized for use by users who want
              high-contrast. For dashboard emails, the alternate palette isn’t used.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">Company</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">Company name where user works. Up to 40 characters are allowed in this
              field.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">Contact</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">Name of the associated contact if the user is a partner user.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname" id="user_fields__CountryLabel"><a name="user_fields__CountryLabel"><!-- --></a>Country</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">Country portion of user’s address. Entry is selected from a picklist of
              standard values, or entered as text. Up to 80 characters are allowed if the field is
              a text field.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">Created By</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">User who created the user including creation date and time. (Read only)</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname" id="user_fields__currencyTitle"><a name="user_fields__currencyTitle"><!-- --></a>Currency</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">
              <span id="user_fields__currencyDescription"><a name="user_fields__currencyDescription"><!-- --></a>User’s default currency for quotas, forecasts, and
                reports. Shown only in orgs using multiple currencies. This currency must be one
                of the active currencies for the org.</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">Custom Links</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">Listing of custom links for users as set up by your administrator.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname" id="user_fields__defaultCurrencyISOCodeTitle"><a name="user_fields__defaultCurrencyISOCodeTitle"><!-- --></a>Default Currency ISO Code</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">
              <span id="user_fields__defaultCurrencyISOCodeDescription"><a name="user_fields__defaultCurrencyISOCodeDescription"><!-- --></a>User’s default currency setting for new
                records. Available only for orgs that use multiple currencies.</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">Default Division</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">
              <p>Division that is applied, by default, to all new accounts and leads created by
                the user, unless the user explicitly sets a different division. When users create
                records related to an account or other record that already has a division, the new
                record is assigned to the existing record’s division. The default division isn’t
                used. </p>
              <p>This setting doesn’t restrict the user from viewing or creating records in
                other divisions. Users can change their default division at any time by setting a
                working division. </p>
              <p style="margin-bottom:0;">Available only in orgs that use divisions to segment
                their data.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">Delegated Approver</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">User lookup field used to select a delegate approver for approval requests.
              Depending on the approval process settings, this user can also approve approval
              requests for the user.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">Department</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">Group that user works for, for example, Customer Support. Up to 80 characters
              are allowed in this field.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">Development Mode</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">
              <p>Enables development mode for creating and editing Visualforce pages. </p>
              <p style="margin-bottom:0;">This
                field is visible only to orgs that have Visualforce enabled.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">Disable Auto Subscription For Feeds</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">Disables automatic feed subscriptions to records owned by a user. Only
              available in orgs with Chatter enabled.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">Division</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">Company division to which user belongs for example, PC Sales Group. Up to 40
              characters are allowed in this field.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname" id="user_fields__EmailLabel"><a name="user_fields__EmailLabel"><!-- --></a>Email</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">Email address of user. Must be a valid email address in the form:
              jsmith@acme.com. Up to 128 characters are allowed in this field.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">Email Encoding</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">Character set and encoding for outbound email sent by user from within
              Salesforce. English-speaking users use ISO-8859-1, which represents all Latin
              characters. UTF-8 (Unicode) represents characters for all languages, however some
              older email software doesn’t support it. Shift_JIS, EUC-JP, and ISO-2022-JP are
              useful for Japanese users.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">Employee Number</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">Identifying number for a user.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">End of day</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">Time of day that user generally stops working. Used to define the times that
              display in the user’s calendar.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname" id="user_fields__FaxLabel"><a name="user_fields__FaxLabel"><!-- --></a>Fax</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">Fax number for user.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">Federation ID</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">The value used to identify a user for federated authentication single
              sign-on.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname" id="user_fields__FirstNameLabel"><a name="user_fields__FirstNameLabel"><!-- --></a>First Name</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">First name of user, as displayed on the user edit page. Up to 40 characters are
              allowed in this field.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname" id="user_fields__flow_user_perm"><a name="user_fields__flow_user_perm"><!-- --></a>Flow User</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">
              <p>Grants the ability to run flows. Available in Developer (with limitations),
                Enterprise, Unlimited, and Performance Editions.</p>
              <p>Enabling this option requires the
                Manage Flow permission.</p>
              <p style="margin-bottom:0;">If the user has the Run Flows permission, don’t
                enable this field.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">Lightning Platform Quick Access Menu</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">Enables the Lightning Platform quick access menu, which appears in object list
              view and record detail pages. The menu provides shortcuts to customization features
              for apps and objects.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname" id="user_fields__informationCurrencyTitle"><a name="user_fields__informationCurrencyTitle"><!-- --></a>Information Currency</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">
              <span id="user_fields__informationCurrencyDescription"><a name="user_fields__informationCurrencyDescription"><!-- --></a>The default currency for all currency amount
                fields in the user record. Available only for orgs that use multiple
                currencies.</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">Knowledge User</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">Grants access to Salesforce Knowledge. The user’s profile determines whether
              the user has access to the Article Management tab or Articles tab. Available in
              Professional, Enterprise, Unlimited, and Performance Editions.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname" id="user_fields__UserLanguageSetting"><a name="user_fields__UserLanguageSetting"><!-- --></a>Language</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">
              <p>
                <span id="user_fields__languageDescription1"><a name="user_fields__languageDescription1"><!-- --></a>The primary language for the user. All text and online
                  help is displayed in this language. In Professional, Enterprise, Unlimited, and
                  Performance Edition orgs, a user’s individual Language setting overrides the org’s
                  Default Language.</span>
              </p>
              <p style="margin-bottom:0;" id="user_fields__languageDescription2"><a name="user_fields__languageDescription2"><!-- --></a>Not available in Personal Edition, Contact Manager, or
                Group Edition™. The org’s Display Language applies to all users.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">Last Login</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">The date and time when the user last successfully logged in. This value is
              updated if 60 seconds have elapsed since the user’s last login. (Read only)</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname" id="user_fields__LastNameLabel"><a name="user_fields__LastNameLabel"><!-- --></a>Last Name</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">Last name of user, as displayed on the user edit page. Up to 80 characters are
              allowed in this field.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">Last Password Change or Reset</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">The date and time of this user’s last password change or reset. This read-only
              field appears only for users with the Manage Users permission.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">Lightning Login</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">Allows the user to enroll in and use Lightning Login, for password-free logins.
              The Enroll option indicates that a Salesforce admin has given the user the option to
              enroll. The Cancel option indicates that the user has enrolled, and can cancel their
              enrollment if needed.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname" id="user_fields__LocaleField"><a name="user_fields__LocaleField"><!-- --></a>Locale</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">
              <p>
                <span id="user_fields__localeDescription"><a name="user_fields__localeDescription"><!-- --></a>Country or geographic region in which user is
                  located.</span>
              </p>
              <p>The <samp class="parmname">Locale</samp> setting affects the format of date, date/time,
                and number fields, and the calendar. For example, dates in the English (United
                States) locale display as 06/30/2000 and as 30/06/2000 in the English (United
                Kingdom) locale. Times in the English (United States) locale display using a
                twelve-hour clock with AM and PM (for example, 2:00 PM), whereas in the English
                (United Kingdom) locale, they’re displayed using a 24-hour clock (for example,
                14:00). The user’s <samp class="parmname">Language</samp> setting determines the language
                of the AM/PM designator in date/time fields. For example, if the user’s language
                is English, times in the Chinese (Singapore) locale display with English AM/PM
                designators.</p>
              <p id="user_fields__LocaleName"><a name="user_fields__LocaleName"><!-- --></a>The <samp class="parmname">Locale</samp> setting also affects the first
                and last name order on <samp class="parmname">Name</samp> fields for users, leads, and
                contacts. For example, Bob Johnson in the English (United States) locale displays
                as Bob Johnson, whereas the Chinese (China) locale displays the name as Johnson
                Bob.</p>
              <p style="margin-bottom:0;">For Personal Edition users, the locale is set at the org level (from Setup, enter
                <kbd>Company Information</kbd> in the Quick Find box, then select
                <strong class="uicontrol">Company Information</strong>). For all other users, their personal
                locale, available at their personal information page, overrides the org
                setting.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">Make Setup My Default Landing Page</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">When this option is enabled, users land in the Setup page when they log
              in.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname" id="user_fields__ManagerLabel"><a name="user_fields__ManagerLabel"><!-- --></a>Manager</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">
              <p><span id="user_fields__ManagerDef"><a name="user_fields__ManagerDef"><!-- --></a>Lookup field used to select the user's manager.</span> This field:</p>
              <ul>
                <li>Establishes a hierarchical relationship, preventing you from selecting a user
                  that directly or indirectly reports to itself. </li>

                <li>Allows Chatter to recommend people and records to follow based on your org's
                  reporting structure.</li>

              </ul>
              <p>This field is especially useful for creating hierarchical workflow rules and
                approval processes without creating more hierarchy fields.</p>
              <p style="margin-bottom:0;">Unlike other
                hierarchy fields, you can inactivate users referenced in the Manager
                field.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">Marketing User</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">
              <p>When enabled and the user has Read permission on contacts or the Import
                permission on Leads, and Edit permission on campaigns, the user can create, edit,
                and delete campaigns, configure advanced campaign setup, and add campaign members
                and update their statuses with the Data Import Wizard. Available in Professional,
                Enterprise, Unlimited, and Performance Editions.</p>
              <p style="margin-bottom:0;">If this option isn’t selected, or
                the user doesn’t have the necessary permissions, the user can only view campaigns
                and advanced campaign setup, edit the Campaign History for a single lead or
                contact, and run campaign reports.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">Middle Name</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">
              <p>Middle name of the user, as displayed on the user edit page. Up to 40
                characters are allowed for this field.</p>
              <p style="margin-bottom:0;">To enable this field, from Setup, enter
                <kbd>User Interface</kbd> in the Quick Find box, then select
                <strong class="uicontrol">User Interface</strong>. In Lightning Experience, the <strong>User
                  Interface</strong> page is the last item under the User Interface node. Then select
                <strong class="uicontrol">Enable Middle Names for Person Names</strong>.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">Mobile</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">
              <p>Cellular or mobile phone number. Up to 40 characters are allowed in this field.
              </p>
              <p>This number is used for SMS-based device activation. Administrators enable
                SMS-based device activation from Setup by entering <kbd>Session
                  Settings</kbd> in the Quick Find box, then selecting <strong class="uicontrol">Session
                  Settings</strong>, and then selecting the <strong class="uicontrol">Enable the SMS method of
                  device activation</strong> option.</p>
              <p>After the SMS method of device
                activation is enabled, users without a verified mobile number in their profiles
                are asked after logging in to register for mobile verification. This process
                applies to users without mobile numbers. Users can take one of the following
                actions. After a user’s mobile phone number is verified, Salesforce uses it to
                authenticate the user when necessary. For example, verification occurs when a user
                logs in from an unknown IP address.</p>
              <ul>
                <li>Enter a mobile phone number and then have it verified with a text message
                  containing a verification code.</li>

                <li>Skip entering a mobile number now, but be asked again at the next login.</li>

                <li>Opt out of mobile verification. Users who select this action can register a
                  mobile number later in their personal information. Chatter Free and Chatter
                  External license users who select this action need an administrator to set the
                  mobile number.</li>

              </ul>
              <p style="margin-bottom:0;">Administrators can also enter users’ mobile numbers and pre-verify them. If
                <strong class="uicontrol">Enable the SMS method of device activation</strong> is enabled
                when an administrator enters a mobile number for a user, or when a mobile number
                is set from an API using the <code>User</code> object, the mobile number is
                considered verified. If <strong class="uicontrol">Enable the SMS method of device
                  activation</strong> isn’t enabled, the new mobile phone number isn’t
                considered verified.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">Mobile Configuration</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">
              <p>The mobile configuration assigned to the user. If no mobile configuration is
                specified, this field defaults to the mobile configuration assigned to the user’s
                profile.</p>
              <p style="margin-bottom:0;">This field is visible to orgs that use Salesforce to manage mobile
                configurations.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">Modified By</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">User who last changed the user fields, including modification date and time.
              (Read only)</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">Monthly Contact and Lead Limit</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">The default number of records per license is 300, but you can assign more or
              fewer, up to the org limit.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">Name</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">Combined first name, middle name (beta), last name, and suffix (beta) of user,
              as displayed on the user detail page.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">Nickname</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">A nickname is the name used to identify this user in an Experience Cloud site.
              Up to 40 alphanumeric characters are allowed. Standard users can edit this
              field.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">Offline User</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">Administrative checkbox that grants the user access to Connect Offline.
              Available in Professional, Enterprise, Unlimited, and Performance Editions.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">Partner Super User</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">Denotes whether a partner portal user is a super user.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">Phone</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">Phone number of user. Up to 40 characters are allowed in this field.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">Profile</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">Administrative field that specifies the user’s base-level permissions to
              perform different functions within the application. You can grant more permissions
              to a user through permission sets.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">Receive Approval Request Emails</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">
              <p>Preference for receiving approval request emails.</p>
              <p style="margin-bottom:0;">This preference also
                affects whether the user receives approval request notifications in the Salesforce
                mobile app or Lightning Experience.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">Receive Salesforce CRM Content Daily Digest</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">Specifies that non-portal users with a Salesforce CRM Content User license and
              Salesforce CRM Content subscription receive a daily email summary if activity occurs
              on their subscribed content, libraries, tags, or authors. To receive email, you must
              also select the <samp class="parmname">Receive Salesforce CRM Content Email Alerts</samp>
              option. <span id="user_fields__portal_perm_needed"><a name="user_fields__portal_perm_needed"><!-- --></a>Portal users don’t need the Salesforce CRM
                Content User license. They need only the View Content in Portals user
                permission.</span></td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">Receive Salesforce CRM Content Email Alerts</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">Specifies that non-portal users with a Salesforce CRM Content User license and
              Salesforce CRM Content subscription receive email notifications if activity occurs
              on their subscribed content, libraries, tags, or authors. To receive real-time email
              alerts, select this option and don’t select the <samp class="parmname">Receive Salesforce CRM
                Content Daily Digest</samp> option. Portal users don’t need the Salesforce CRM
              Content User license. They need only the View Content in Portals user
              permission.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">Return Address</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">The user’s return email address for email sent from Salesforce.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">Role</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">
              <p>Administrative field that specifies position of user within an organization,
                for example, Western Region Support Manager. Roles are selected from a picklist of
                available roles, which the administrator can change. Users with the View Roles and
                Role Hierarchy permission can view role information.</p>
              <p style="margin-bottom:0;">Not available in Personal
                Edition, Contact Manager, or Group Edition.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">Salesforce CRM Content User</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">Indicates whether a user can use Salesforce CRM Content. Available in
              Professional, Enterprise, Unlimited, and Performance Editions.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">Self-Registered via Customer Portal</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">When enabled, specifies that the user was created via self-registration to a
              Customer Portal. Available in Enterprise, Unlimited, and Performance
              Editions.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">Security Key (U2F)</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">Allows the user to register and use a U2F-compatible security key as a second
              factor of authentication. The Register option indicates that a Salesforce admin has
              given users in the org the option to register a security key. The Remove option
              indicates that the user has registered a security key, and can remove their
              registration if needed.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">Send Apex Warning Emails</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">
              <p>Specifies that users receive an email notification whenever they execute Apex
                that surpasses more than 50 percent of allocated governor limits.</p>
              <p style="margin-bottom:0;">Available in
                Developer, Enterprise, Unlimited, and Performance Editions only.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">Show View State in Development Mode</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">
              <p>Enables the View State tab in the development mode footer for Visualforce
                pages. </p>
              <p style="margin-bottom:0;">This field is only visible to orgs that have Visualforce enabled and
                <strong class="uicontrol">Development Mode</strong> selected.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">Site.com Contributor User</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">
              <p>Allocates one Site.com Contributor license to the user, granting the user
                limited access to Site.com Studio. Users with a Contributor license can use Site.com
                Studio to edit site content only.</p>
              <p>The number of user records with this checkbox
                enabled can’t exceed the total number of Site.com Contributor licenses your org
                has.</p>
              <p style="margin-bottom:0;" id="user_fields__availableIfSiteforceEnabled"><a name="user_fields__availableIfSiteforceEnabled"><!-- --></a>Available in Developer, Enterprise,
                Unlimited, and Performance Editions, only if Site.com is enabled for your
                org.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">Site.com Publisher User</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">
              <p>Allocates one Site.com Publisher license to the user, granting the user full
                access to Site.com Studio. Users with a Publisher license can build and style
                websites, control the layout and functionality of pages and page elements, and add
                and edit content.</p>
              <p>The number of user records with this checkbox enabled can’t
                exceed the total number of Site.com Publisher licenses your org
                has.</p>
              <p style="margin-bottom:0;">Available in Developer, Enterprise, Unlimited, and Performance
                Editions, only if Site.com is enabled for your org.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">Start of day</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">Time of day that user generally starts working. Used to define the times that
              display in the user’s calendar.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname" id="user_fields__StateLabel"><a name="user_fields__StateLabel"><!-- --></a>State/Province</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 "> State or province portion of user’s address. Entry is selected from a picklist
              of standard values, or entered as text. Up to 80 characters are allowed if the field
              is a text field. </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">Suffix</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">
              <p>Name suffix of the user, as displayed on the user edit page. Up to 40
                characters are allowed for this field.</p>
              <p style="margin-bottom:0;">To enable this field, from Setup, enter
                <kbd>User Interface</kbd> in the Quick Find box, then select
                <strong class="uicontrol">User Interface</strong>. In Lightning Experience, the <strong>User
                  Interface</strong> page is the last item under the User Interface node. Then select
                <strong class="uicontrol">Enable Name Suffixes for Person Names</strong>.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">Temporary Verification Code</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">Users can enter a temporary code when they forget or lose the verification
              method that they usually use for multi-factor authentication. Only Salesforce admins
              can generate or expire a temporary code for a user. Users can expire their own
              code.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname" id="user_fields__timeZoneTitle"><a name="user_fields__timeZoneTitle"><!-- --></a>Time Zone</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">
              <p>
                <span id="user_fields__timeZomeDescription"><a name="user_fields__timeZomeDescription"><!-- --></a>Primary time zone in which user works.</span>
              </p>
              <p style="margin-bottom:0;" id="user_fields__timeZoneUSNote"><a name="user_fields__timeZoneUSNote"><!-- --></a>Users in Arizona select the setting
                with <strong class="uicontrol">America/Phoenix</strong>, and users in parts of Indiana that
                don’t follow Daylight Savings Time select the setting with
                <strong class="uicontrol">America/Indianapolis</strong>.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname" id="user_fields__TitleLabel"><a name="user_fields__TitleLabel"><!-- --></a>Title</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">Job title of user. Up to 80 characters are allowed in this field.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">Used Space</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">Amount of disk storage space the user is using.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">User License</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">Indicates the type of user license.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname">Username</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">Administrative field that defines the user’s login. Up to 80 characters are
              allowed in this field.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">Verified Return Address</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">For users who specified a return email address that differs from their user
              email address before Spring ’25, this field indicates whether the user manually
              verified their return email address. When users specify a return email address in
              Spring ’25 and later, this field is always true.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e60 ">
              <samp class="parmname" id="user_fields__ZipLabel"><a name="user_fields__ZipLabel"><!-- --></a>Zip/Postal Code</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51267e63 ">ZIP code or postal code portion of user’s address. Up to 20 characters are
              allowed in this field.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [View and Manage Users](https://help.salesforce.com/s/articleView?id=platform.admin_users.htm&release=264.0.0&type=5 "In the user list, you can view and manage all users in your Salesforce org and Experience Cloud sites and portals.")
- [User Licenses](https://help.salesforce.com/s/articleView?id=platform.users_understanding_license_types.htm&release=264.0.0&type=5 "Every user requires a user license to access Salesforce. Depending on your product, edition, and add-ons, there are various types of user licenses available. See how user licenses work to ensure you’re allocating them appropriately and effectively.")
- [View Your Organization’s Feature Licenses](https://help.salesforce.com/s/articleView?id=platform.users_viewing_feature_licenses.htm&release=264.0.0&type=5 "View the feature licenses your company has purchased to know what you have available to assign to your users.")
- [Restrict User Email Domains](https://help.salesforce.com/s/articleView?id=platform.users_email_domain_restrict.htm&release=264.0.0&type=5 "You can define an allowlist to restrict the email domains allowed in a user’s Email field.")