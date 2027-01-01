---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 38d13cf763139feb20f9c6d5eb983ea923784fa20676b07ca93f228ffc7e23ca
title: LoginEvent Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/enhanced_transaction_security_policy_types_login.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.enhanced_transaction_security_policy_types_login.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe66cba3a46d91ce7d4519ac673f0609d1f77fd70c0954e2ec52deaf79e141ba
description: Login event policies track login activity and enforce your login requirements.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# LoginEvent Policies

Login event policies track login activity and enforce your login requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning
            Experience.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
              Editions</p>
            <p style="margin-bottom:0;">Requires Salesforce Shield or Salesforce Event Monitoring add-on
              subscriptions.</p>
          </td>

        </tr>
      </tbody>
    </table>

## Policy at a Glance

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d127828e74">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d127828e77">Conditions Available in Condition Builder</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d127828e80">Actions</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d127828e83">Considerations</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" id="enhanced_transaction_security_policy_types_login__login_event_type" style="vertical-align:top;" headers="d127828e74 ">LoginEvent</td>

            <td data-label="Conditions Available in Condition Builder" class="slds-cell-wrap" id="enhanced_transaction_security_policy_types_login__login_conditions" style="vertical-align:top;" headers="d127828e77 ">API Type, API Version, Application, Authentication Method
              Reference, Browser, Country, Login Subtype, Login Type, Login URL, Platform, Session Level,
              Source IP, TLS Protocol, User ID, User Type, Username</td>

            <td data-label="Actions" class="slds-cell-wrap" id="enhanced_transaction_security_policy_types_login__block_actions" style="vertical-align:top;" headers="d127828e80 ">Block, Notifications, Multi-Factor Authentication (for UI
              logins)</td>

            <td data-label="Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d127828e83 ">
              <ul>
                <li>UI logins with username and password, SAML single sign-on logins, and API-based logins
                  (OAuth, REST, SOAP) are captured.</li>

                <li>Multi-factor authentication isn’t supported for Lightning Login (passwordless login)
                  users or for API-based logins. For API-based logins, the action is upgraded to Block.</li>

                <li>LoginEvent policies aren’t triggered by invalid login attempts such as incorrect
                  passwords.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## What You Can Do With It

You can target specific login behaviors that reduce performance or pose a security risk. Create a policy that can:

- Block users who log in from certain locations
- Require multi-factor authentication for users logging in from unsupported browsers
- Monitor logins from specific applications

## How Does LoginEvent Compare to Login Log Lines and Login History?

| Feature | LoginEvent | Login Log Lines | Login History |
| --- | --- | --- | --- |
| Standard Object or File | LoginEvent | EventLogFile (Login event type) | LoginHistory |
| Data Duration Until Deleted | 6 months | 30 days | 6 months |
| Access | API | API download, Event Monitoring Analytics app | Setup UI, API |
| Permissions | View Real-Time Event Monitoring Data | View Event Log Files | Manage Users |
| Extensibility | Yes, using the AdditionalInfo field | No | No |
| Availability | Included with Event Monitoring add-on or Real-Time Event Monitoring | Included with Event Monitoring add-on | Included with all orgs |