---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5586d1fcdb9bc425f78b6215540de30c2292b78cb924285eddd2eed0fe95d539
title: Marketing Cloud MFA for SSO Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_mfa_sso_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_mfa_sso_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 71bd2fb39cd4e0f89f362f875cd61b26a5f1650835014a548b1930d8ac92c557
description: Turn on Marketing Cloud MFA to require multi-factor authentication (MFA) for single sign-on (SSO) users whose identity provider sends weak or missing MFA signals. It’s also a good practice to turn on Marketing Cloud MFA as a fallback option in case your identity provider stops sending strong MFA signals.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Marketing Cloud MFA for SSO Users

Turn on Marketing Cloud MFA to require multi-factor authentication (MFA) for single sign-on (SSO) users whose identity provider sends weak or missing MFA signals. It’s also a good practice to turn on Marketing Cloud MFA as a fallback option in case your identity provider stops sending strong MFA signals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d67418e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67418e38 ">To turn on Marketing Cloud MFA for your enterprise:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67418e38 ">Marketing Cloud Administrator</td>

          </tr>
        </tbody>
      </table>

When a user or admin logs in with SSO, Marketing Cloud Engagement checks for authentication context reference (ACR) and authentication method reference (AMR) signals in the response from your identity provider. Without these signals, Marketing Cloud Engagement can’t determine whether the user completed the MFA process, and the user can’t log in. To make sure that your users have a method of logging in, turn on Marketing Cloud MFA.

The login experience depends on the strength of the authentication signals from your identity provider, whether Marketing Cloud MFA is turned on in your account, and whether the user is enrolled in Marketing Cloud MFA. This table describes the login process for users and admins.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:60%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67418e80">If the user is…</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67418e83">And the MFA signal is…</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67418e86">Then…</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="If the user is…" class="slds-cell-wrap" style="vertical-align:top;" headers="d67418e80 ">Not an admin</td>

            <td data-label="And the MFA signal is…" class="slds-cell-wrap" style="vertical-align:top;" headers="d67418e83 ">Phishing-Resistant or Strong</td>

            <td data-label="Then…" class="slds-cell-wrap" style="vertical-align:top;" headers="d67418e86 ">The user is logged in to Marketing Cloud Engagement.</td>

          </tr>
          <tr class="">
            <td data-label="If the user is…" class="slds-cell-wrap" style="vertical-align:top;" headers="d67418e80 ">Not an admin</td>

            <td data-label="And the MFA signal is…" class="slds-cell-wrap" style="vertical-align:top;" headers="d67418e83 ">Weak</td>

            <td data-label="Then…" class="slds-cell-wrap" style="vertical-align:top;" headers="d67418e86 ">
              <p>If Marketing Cloud MFA is turned on, the user is prompted to set up an MFA
                method.</p>
              <p style="margin-bottom:0;">If Marketing Cloud MFA is turned off, the user can’t log in.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="If the user is…" class="slds-cell-wrap" style="vertical-align:top;" headers="d67418e80 ">An admin</td>

            <td data-label="And the MFA signal is…" class="slds-cell-wrap" style="vertical-align:top;" headers="d67418e83 ">Phishing-Resistant</td>

            <td data-label="Then…" class="slds-cell-wrap" style="vertical-align:top;" headers="d67418e86 ">The admin is logged in to Marketing Cloud Engagement.</td>

          </tr>
          <tr class="">
            <td data-label="If the user is…" class="slds-cell-wrap" style="vertical-align:top;" headers="d67418e80 ">An admin</td>

            <td data-label="And the MFA signal is…" class="slds-cell-wrap" style="vertical-align:top;" headers="d67418e83 ">Strong or Weak</td>

            <td data-label="Then…" class="slds-cell-wrap" style="vertical-align:top;" headers="d67418e86 ">
              <p>If Marketing Cloud MFA is turned on, the admin is prompted to set up a PR-MFA
                method.</p>
              <p style="margin-bottom:0;">If Marketing Cloud MFA is turned off, or if the admin uses an MFA method that
                isn’t PR-MFA, the admin can’t log in.</p>
            </td>

          </tr>
        </tbody>
      </table>

A user or admin who logs in by using Marketing Cloud MFA completes the Marketing Cloud MFA challenge on each subsequent login that uses insufficient MFA signals.

#### See Also

- [Analyze a SAML Response](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_analyze_saml_response.htm&release=264.0.0&type=5 "Check the strength of the authentication signals that your SSO identity provider sends to Marketing Cloud Engagement, by using the SAML Response Analyzer.")

## Turn On Marketing Cloud MFA

An admin can turn on Marketing Cloud MFA for an enterprise. If your organization plans to use Marketing Cloud MFA, make sure all of your users have a valid email address in Marketing Cloud Engagement.

During the enrollment process, Marketing Cloud Engagement sends a verification to the notification address for the user. If the user doesn’t have a notification address, it sends the verification email to the address associated with the user account. If neither option is a valid email address, the user can’t complete the MFA enrollment process.

1. Log in to your parent Marketing Cloud Engagement account as a Marketing Cloud Administrator.
2. In Setup, go to **Security** | **Multi-Factor Authentication**.
3. Click **Edit**.
4. Turn on **Allow Marketing Cloud MFA for SAML SSO Users With Weak IdP Signals**.
5. Save your changes.

After you turn on this feature, SSO users can enroll in Marketing Cloud MFA if your identity provider doesn’t send the necessary authentication signals.