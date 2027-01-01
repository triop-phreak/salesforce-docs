---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc02df473667d1450f1c4bfdeb5e46eb13749361799a90f8e4d229277c98db6a
title: Refresh Token Idle TTL Is Limited to 30 Days
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_security_refresh_token_ttl.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_refresh_token_ttl.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 50663c0644dd58a95f60c92bc53115d5c3596ed4b02aa4a67638beb1dbea5e8c
description: To protect your data, Salesforce limits how long an idle OAuth refresh token can stay valid. With the enforced idle time-to-live (TTL) setting, refresh tokens expire if they haven’t been used for 30 days. When a refresh token expires due to inactivity, the associated access token is revoked and the app must request a new access token. Additionally, for integrations that don’t use refresh tokens, this control caps the access token lifetime at 30 days from the last login date. At the time of enforcement, Salesforce immediately expires refresh tokens that have been idle for more than 30 days along with their associated access token. Salesforce also immediately expires access tokens where the last login date was more than 30 days ago. As a result of these expirations, users can be logged out and background integrations can be required to request new access tokens. Before Salesforce enforces this change, review how your apps behave when OAuth tokens expire.
products:
  - Cross Cloud
release: "264"
---
# Refresh Token Idle TTL Is Limited to 30 Days

To protect your data, Salesforce limits how long an idle OAuth refresh token can stay valid. With the enforced idle time-to-live (TTL) setting, refresh tokens expire if they haven’t been used for 30 days. When a refresh token expires due to inactivity, the associated access token is revoked and the app must request a new access token. Additionally, for integrations that don’t use refresh tokens, this control caps the access token lifetime at 30 days from the last login date. At the time of enforcement, Salesforce immediately expires refresh tokens that have been idle for more than 30 days along with their associated access token. Salesforce also immediately expires access tokens where the last login date was more than 30 days ago. As a result of these expirations, users can be logged out and background integrations can be required to request new access tokens. Before Salesforce enforces this change, review how your apps behave when OAuth tokens expire.

**Where:** Applies to external client apps and connected apps, including apps that are installed in subscriber orgs. External client apps are available in Professional, Enterprise, Performance, Unlimited, and Developer editions. Connected apps are available in Group, Essentials, Professional, Enterprise, Performance, Unlimited, and Developer editions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note Salesforce already enforces this limit for these external client apps and connected apps:

- Partner Apps. See [Salesforce Connected Apps & ECA Security Controls - Partner App FAQs](https://help.salesforce.com/s/articleView?id=005387798&type=1&language=en_US).
- Apps created in July 2026 and later. See [OAuth Security Controls Are Enforced for New External Client Apps and Connected Apps](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_oauth_controls_new_apps.htm&release=262&type=5&language=en_US).

**When:** Salesforce enforces this change in sandboxes on a rolling basis starting on October 21, 2026. This change is enforced in production orgs, scratch orgs, and Developer Edition orgs on a rolling basis starting on November 4, 2026.

**Why:** Threat actors can use stolen OAuth tokens to get access to your Salesforce data. This change limits the window of opportunity to use a stolen or leaked token.

To enforce this change, Salesforce enables the OAuth setting Limit Idle Refresh Token Time-to-Live (TTL) to 30 Days for all connected apps and external client apps. Although the text under the setting indicates that you can contact Salesforce Customer Support to change the setting, that option is no longer available after enforcement.

![External client app settings with idle refresh token TTL limit enforced](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/security_refresh_token_ttl.png)

**How:**

With the limit enabled, your app’s refresh token policies change. For some policies, Salesforce doesn’t automatically update the UI and metadata to reflect the new behavior. To fix any inconsistencies, update your app. See these instructions for [external client apps](https://help.salesforce.com/s/articleView?id=xcloud.eca_limit_idle_refresh_token_ttl.htm&type=5&language=en_US) and for [connected apps](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_limit_idle_ttl.htm&type=5&language=en_US).

After Salesforce enforces this control, here are the impacts:

1. Immediate expiration of all existing refresh tokens that have remained unused for 30 days or longer, along with their associated access token.
2. For flows that don't use refresh tokens, immediate expiration of existing access tokens where the last login date was more than 30 days ago.
3. Ongoing enforcement of the new control. After enforcement, unused refresh tokens and associated access tokens expire when the refresh token hits 30 days of inactivity. For flows that don't use refresh tokens, access tokens expire 30 days after their last login date.

Here’s how these impacts apply to different types of integrations:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100223e132">Integration</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100223e135">What Happens?</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100223e138">Action Required</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Integration" class="slds-cell-wrap" style="vertical-align:top;" headers="d100223e132 ">Background integrations that use refresh tokens</td>

          <td data-label="What Happens?" class="slds-cell-wrap" style="vertical-align:top;" headers="d100223e135 ">
            <p>If the refresh token has been idle for more than 30 days, Salesforce revokes the refresh
              token and associated access token. Salesforce returns this error:</p>
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
"error":"invalid_grant",
"error_description":"expired access/refresh token"
}
</code></pre>
            <p style="margin-bottom:0;">The app must request a new access token and refresh token.</p>
          </td>

          <td data-label="Action Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100223e138 ">If refresh tokens expire, the integration must reauthorize the app. </td>

        </tr>
        <tr class="">
          <td data-label="Integration" class="slds-cell-wrap" style="vertical-align:top;" headers="d100223e132 ">Interactive end-user apps that use refresh tokens</td>

          <td data-label="What Happens?" class="slds-cell-wrap" style="vertical-align:top;" headers="d100223e135 ">If the refresh token has been idle for more than 30 days, Salesforce revokes the
            refresh token and associated access token and logs out the user. </td>

          <td data-label="Action Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100223e138 ">The end user must log in again.</td>

        </tr>
        <tr class="">
          <td data-label="Integration" class="slds-cell-wrap" style="vertical-align:top;" headers="d100223e132 ">Flows that don’t use refresh tokens</td>

          <td data-label="What Happens?" class="slds-cell-wrap" style="vertical-align:top;" headers="d100223e135 ">
            <p>If the last login date of the access token was more than 30 days ago, it expires. </p>
            <p>If
              the integration is making a resource request at the time of expiration, such as a SOAP API
              request, Salesforce returns an <code>INVALID_SESSION_ID</code> exception code.</p>
            <div>
              <p>For
                requests to the <samp class="filepath">services/oauth2/singleaccess</samp> endpoint, Salesforce
                returns this error: </p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
"error":"invalid_token",
"error_description":"this token is invalid, unknown, or malformed"
}
</code></pre>
            </div>
            <p>For requests to the <samp class="filepath">/services/oauth2/introspect</samp>
              endpoint, Salesforce returns this error:</p>
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
"active": false
}
</code></pre>
            <p style="margin-bottom:0;">In all cases, the app must request a new access token.</p>
          </td>

          <td data-label="Action Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d100223e138 ">None. Your integration performs the initial flow again to get a new access
            token.</td>

        </tr>
      </tbody>
    </table>

For more information about how to prepare, see [Security Change: Refresh Token Idle TTL Is Limited to 30 Days](https://help.salesforce.com/s/articleView?id=005461275&type=1&language=en_US).