---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1ce7ff5daa3874bd78633dd7749e1c2da5be97d6dcca9f5e6a9811fdace2e1b
title: Expire an MFA Temporary Verification Code for Salesforce Orgs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_temp_id_verification_code_expire.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_temp_id_verification_code_expire.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d51d8e51803969695c0eb251d5df1e760b72835c30025eb213743f1a1a910ecd
description: Expire a user’s temporary verification code when the user no longer needs it for multi-factor authentication (MFA).
products:
  - Security
release: "264"
---
# Expire an MFA Temporary Verification Code for Salesforce Orgs

Expire a user’s temporary verification code when the user no longer needs it for multi-factor authentication (MFA).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25782e56">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25782e56 ">To expire a user’s temporary verification code:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25782e56 ">Manage Multi-Factor Authentication in User Interface</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_important.png)

Important

Salesforce enforces MFA requirements in the summer of 2026. See these articles for more information and detailed rollout timelines.

- [Prepare for MFA Enforcement for All Employee Users](https://help.salesforce.com/s/articleView?id=005321561&type=1&language=en_US).
- [Prepare for Phishing-Resistant MFA Enforcement for Privileged Users including Admins](https://help.salesforce.com/s/articleView?id=005321563&type=1&language=en_US).

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Users**.
2. Select the name of the user whose temporary verification code you want to expire.
3. Find Temporary Verification Code, then select **Expire Now**.

#### See Also

- [Generate a Temporary Verification Code for MFA Logins to Salesforce Orgs](https://help.salesforce.com/s/articleView?id=xcloud.security_temp_id_verification_code_generate.htm&release=264.0.0&type=5 "If a user forgets or loses the identity verification method that they use for multi-factor authentication (MFA), generate a temporary verification code so they can log in while you sort out the issue. You can control how long codes are valid, up to 24 hours. A user can log in multiple times with their code until it expires. Temporary verification codes are valid for MFA only. They can’t be used for device activation, when a user must verify their identity because they’re logging in from an unrecognized browser or app.")