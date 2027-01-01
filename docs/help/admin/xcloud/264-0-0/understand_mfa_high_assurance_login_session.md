---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1877caab8f157efec3d0ffd2e28e2ed1fa95ac920ad169dfe7c15f73c9b43c96
title: Understand the Relationship Between MFA and a High Assurance Login Session (Salesforce Orgs)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/understand_mfa_high_assurance_login_session.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.understand_mfa_high_assurance_login_session.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b1e7ac7ad4831a78b9587f92526ee1d44969d0b87590219a72da1de37cd6a32
description: Certain operations in Salesforce are available only to admins and other privileged users who have a high assurance session. When multi-factor authentication (MFA) is enabled, a high assurance level of security is required to generate temporary verification codes. It’s also necessary for using the Login As feature without needing end users to respond to MFA challenges for you. If your org uses session-level policies, some sensitive actions such as accessing reports or managing IP addresses can require a high assurance session. Avoid access problems by making sure the appropriate users automatically get a high assurance session when they log in to Salesforce.
products:
  - Security
release: "264"
---
# Understand the Relationship Between MFA and a High Assurance Login Session (Salesforce Orgs)

Certain operations in Salesforce are available only to admins and other privileged users who have a high assurance session. When multi-factor authentication (MFA) is enabled, a high assurance level of security is required to generate temporary verification codes. It’s also necessary for using the Login As feature without needing end users to respond to MFA challenges for you. If your org uses session-level policies, some sensitive actions such as accessing reports or managing IP addresses can require a high assurance session. Avoid access problems by making sure the appropriate users automatically get a high assurance session when they log in to Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_important.png)

Important

Salesforce enforces MFA requirements in the summer of 2026. See these articles for more information and detailed rollout timelines.

- [Prepare for MFA Enforcement for All Employee Users](https://help.salesforce.com/s/articleView?id=005321561&type=1&language=en_US).
- [Prepare for Phishing-Resistant MFA Enforcement for Privileged Users including Admins](https://help.salesforce.com/s/articleView?id=005321563&type=1&language=en_US).

To ensure users automatically get a high assurance session when they access Salesforce, from [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Session Settings**.

Depending on your MFA implementation, make these settings on the Session Settings page.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">If users log in directly to Salesforce with a username and
              password:</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><a name="understand_mfa_high_assurance_login_session__ul_y2w_zzj_ccc"><!-- --></a>
            <ul id="understand_mfa_high_assurance_login_session__ul_y2w_zzj_ccc">
              <li>
                <p>Make sure Multi-Factor Authentication is in the High Assurance column.</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">If users access Salesforce via single sign-on (SSO) only and you’re
              using your SSO provider’s MFA solution:</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><a name="understand_mfa_high_assurance_login_session__ul_ddd_b1k_ccc"><!-- --></a>
            <ul id="understand_mfa_high_assurance_login_session__ul_ddd_b1k_ccc">
              <li>
                <p dir="ltr">Put your SSO provider in the High Assurance column.</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">If users access Salesforce via SSO only and you’re using the MFA
              functionality provided by Salesforce:</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><a name="understand_mfa_high_assurance_login_session__ul_ntj_b1k_ccc"><!-- --></a>
            <ul id="understand_mfa_high_assurance_login_session__ul_ntj_b1k_ccc">
              <li>
                <p dir="ltr">Put your SSO provider in the Standard column.</p>
              </li>

              <li>
                <p dir="ltr">Make sure Multi-Factor Authentication is in the High Assurance column.</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">If users can log in directly as well as via SSO using your SSO
              provider’s MFA solution:</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><a name="understand_mfa_high_assurance_login_session__ul_gv4_c1k_ccc"><!-- --></a>
            <ul id="understand_mfa_high_assurance_login_session__ul_gv4_c1k_ccc">
              <li>
                <p dir="ltr">Make sure Multi-Factor Authentication is in the High Assurance column</p>
              </li>

              <li>
                <p dir="ltr">Put your SSO provider in the High Assurance column.</p>
              </li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note While it’s possible to reconfigure an org so that MFA logins result in a standard session, we don’t recommend doing so. Admins and other privileged users won’t be able to achieve the necessary level of security to perform tasks that require a high assurance session.