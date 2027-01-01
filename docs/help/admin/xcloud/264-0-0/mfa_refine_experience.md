---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc0c268049c9939acc49d063f9bca5a51c339f63b0bc70f2a1abc17a447a17c3
title: Refine the MFA User Experience for Salesforce Orgs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/mfa_refine_experience.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.mfa_refine_experience.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d79e4fb46749ba7c839a40f95e6a2a33861f649824acde763525e43fa1b98c3c
description: Plan periodic reviews of your multi-factor authentication (MFA) implementation to verify it’s meeting your users’ needs. Consider enhancing the MFA user experience by enabling Lightning Login.
products:
  - Security
release: "264"
---
# Refine the MFA User Experience for Salesforce Orgs

Plan periodic reviews of your multi-factor authentication (MFA) implementation to verify it’s meeting your users’ needs. Consider enhancing the MFA user experience by enabling Lightning Login.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_important.png)

Important

Salesforce enforces MFA requirements in the summer of 2026. See these articles for more information and detailed rollout timelines.

- [Prepare for MFA Enforcement for All Employee Users](https://help.salesforce.com/s/articleView?id=005321561&type=1&language=en_US).
- [Prepare for Phishing-Resistant MFA Enforcement for Privileged Users including Admins](https://help.salesforce.com/s/articleView?id=005321563&type=1&language=en_US).

Lightning Login gives users fast, convenient, and secure password-free access to their Salesforce account. It satisfies the terms of the contractual MFA requirement by requiring Salesforce Authenticator (something a user has) and a PIN or biometric scan on their mobile device (something the user is). See [Enable Lightning Logins for Password-Free Logins](https://help.salesforce.com/s/articleView?id=xcloud.security_ll_enable.htm&release=264.0.0&type=5 "Enable Lightning Login to give your users the enhanced speed, convenience, and security of password-free logins. After enabling Lightning Login and assigning the required permission to your users, encourage them to individually enroll in this password-free login feature.").