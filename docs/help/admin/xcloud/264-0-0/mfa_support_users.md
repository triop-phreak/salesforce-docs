---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42dc531c65f14570fdab9a2cabb1fb4d1f6d272fc172ae75b2cce0d971264056
title: Support Your Multi-Factor Authentication Implementation for Salesforce Orgs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/mfa_support_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.mfa_support_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 385895e2328a134f974f80156aeb1ce100a200295f7c870bfd69d84d645f3bda
description: After multi-factor authentication (MFA) is enabled, it introduces some new admin responsibilities to support users and maintain operations. Common tasks involve helping users solve verification method or authentication issues, including account lockouts. It’s also valuable to monitor MFA usage patterns over time for insights such as the most and least used verification methods, or recurring login problems. And consider MFA optimizations that can improve the user experience. Need help? You can assign MFA management permissions to trusted users.
products:
  - Security
release: "264"
---
# Support Your Multi-Factor Authentication Implementation for Salesforce Orgs

After multi-factor authentication (MFA) is enabled, it introduces some new admin responsibilities to support users and maintain operations. Common tasks involve helping users solve verification method or authentication issues, including account lockouts. It’s also valuable to monitor MFA usage patterns over time for insights such as the most and least used verification methods, or recurring login problems. And consider MFA optimizations that can improve the user experience. Need help? You can assign MFA management permissions to trusted users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_important.png)

Important

Salesforce enforces MFA requirements in the summer of 2026. See these articles for more information and detailed rollout timelines.

- [Prepare for MFA Enforcement for All Employee Users](https://help.salesforce.com/s/articleView?id=005321561&type=1&language=en_US).
- [Prepare for Phishing-Resistant MFA Enforcement for Privileged Users including Admins](https://help.salesforce.com/s/articleView?id=005321563&type=1&language=en_US).

- **[Delegate MFA Management Tasks for Salesforce Orgs](https://help.salesforce.com/s/articleView?id=xcloud.security_delegate_2fa_mgt_ui.htm&release=264.0.0&type=5)**  
    Set up Salesforce admins, and trusted users who aren’t admins, to provide support for your org’s multi-factor authentication (MFA) implementation. For example, suppose you want your company’s Help Desk staff to assist admins by generating temporary verification codes for users who have lost or forgot their MFA verification methods. Assign the Manage Multi-Factor Authentication in User Interface user permission to all admins and anyone else who is supporting MFA, so they can generate codes and help end users with other MFA tasks.
- **[Resolve MFA Access Issues for Your Users (Salesforce Orgs)](https://help.salesforce.com/s/articleView?id=xcloud.mfa_access_recovery.htm&release=264.0.0&type=5)**  
    As a Salesforce admin, part of your role is managing and maintaining user access. With multi-factor authentication (MFA) in effect for your org, it’s important to know how to resolve MFA-related access issues that users can encounter. There are three likely scenarios. A user doesn’t have access to their MFA verification method and can’t log in. A user loses or replaces a verification method and must register a new one. And the connection between a user’s registered verification method and their Salesforce account stops working. Use temporary verification codes to allow users to regain access immediately. When dealing with a broken connection or a missing verification method, revoke the connection and help the user set up a new method.
- **[Monitor MFA Usage in Your Salesforce Org](https://help.salesforce.com/s/articleView?id=xcloud.mfa_monitor_usage_core.htm&release=264.0.0&type=5)**  
    Monitor multi-factor authentication (MFA) usage patterns and metrics to get a good understanding of your users’ experiences. There are several tools for monitoring and reporting on MFA usage patterns in your org. Options include the Lightning Usage App, MFA list views and the Identity Verification Methods report, and an MFA dashboard from Salesforce Labs.
- **[Refine the MFA User Experience for Salesforce Orgs](https://help.salesforce.com/s/articleView?id=xcloud.mfa_refine_experience.htm&release=264.0.0&type=5)**  
    Plan periodic reviews of your multi-factor authentication (MFA) implementation to verify it’s meeting your users’ needs. Consider enhancing the MFA user experience by enabling Lightning Login.