---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb2989008c98c1e81b6e3dec744bc2330554ed294f7c871066969c22b9cec5f2
title: Keep Your Salesforce Org in Compliance with the MFA Requirement When Using an Approved Alternative Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_mfa_alt_methods.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_mfa_alt_methods.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: efda2ff17037e28dc6a514d41e774da4e00f4780322a54f890edf2a1ce8979bd
description: Are you satisfying the contractual MFA requirement with an approved alternative to MFA, such as employing certificate-based authentication that requires a PIN or using a combination of trusted devices and trusted networks for account access? Here are some tips to keep your production org in compliance with the requirement while ensuring appropriate users don’t receive MFA challenges when logging in.
products:
  - Security
release: "264"
---
# Keep Your Salesforce Org in Compliance with the MFA Requirement When Using an Approved Alternative Configuration

Are you satisfying the contractual MFA requirement with an approved alternative to MFA, such as employing certificate-based authentication that requires a PIN or using a combination of trusted devices and trusted networks for account access? Here are some tips to keep your production org in compliance with the requirement while ensuring appropriate users don’t receive MFA challenges when logging in.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both <strong>Salesforce Classic</strong> (<a href="https://help.salesforce.com/s/articleView?id=overview_edition_lex_only.htm&amp;language=en_US&amp;type=5" target="_blank">not available in all orgs</a>) and <strong>Lightning Experience</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_important.png)

Important

Salesforce enforces MFA requirements in the summer of 2026. See these articles for more information and detailed rollout timelines.

- [Prepare for MFA Enforcement for All Employee Users](https://help.salesforce.com/s/articleView?id=005321561&type=1&language=en_US).
- [Prepare for Phishing-Resistant MFA Enforcement for Privileged Users including Admins](https://help.salesforce.com/s/articleView?id=005321563&type=1&language=en_US).

- In Setup, on the Identity Verification page, keep the **Require multi-factor authentication (MFA) for all direct UI logins to your Salesforce org** setting turned on. When this setting is disabled, all Salesforce admins see a recurring warning prompt when working in Setup, indicating that the org doesn’t satisfy the MFA requirement.
- Waive MFA for all users who access your production org via an approved MFA alternative. This step ensures that the appropriate users aren’t prompted for MFA when they log in—even when the MFA org setting is turned on. To waive MFA for specific users, see [Waive Multi-Factor Authentication for Exempt Users Permission](https://help.salesforce.com/s/articleView?id=xcloud.security_mfa_exclude_exempt_users.htm&release=264.0.0&type=5 "The Waive Multi-Factor Authentication for Exempt Users user permission previously allowed you to exempt specific users from MFA for use cases such as automation. After Salesforce enforces MFA requirements in your org, this permission no longer automatically exempts users from MFA.").

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_tip.png)

Tip If all users in your org log in with an approved alternative to MFA, you can simplify your configuration by disabling the **Require multi-factor authentication (MFA) for all direct UI logins to your Salesforce org** setting. Salesforce admins can safely ignore the recurring prompt that warns your org doesn’t comply with the MFA requirement.