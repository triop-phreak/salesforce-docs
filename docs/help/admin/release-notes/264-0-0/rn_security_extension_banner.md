---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 04d4605c3e0ac7f8b20cadc1ce157b97ad0d53e77e68bd482ee0a1a5c77301fe
title: Keep Up With Enforcement Dates for Select Security Controls
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_security_extension_banner.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_extension_banner.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1ec7618393521e6fd6513628c486dea201a103c8725f99c4d324f870356ac83
description: A new banner helps you manage enforcement dates as you finish preparing for multi-factor authentication (MFA) and step-up authentication controls. You see this banner only if you received an extension for MFA for all users, MFA for exempt users, phishing-resistant MFA, or step-up authentication for report exports. Click “View updates” in the banner to see a list of controls with links to related release updates.
products:
  - Cross Cloud
release: "264"
---
# Keep Up With Enforcement Dates for Select Security Controls

A new banner helps you manage enforcement dates as you finish preparing for multi-factor authentication (MFA) and step-up authentication controls. You see this banner only if you received an extension for MFA for all users, MFA for exempt users, phishing-resistant MFA, or step-up authentication for report exports. Click “View updates” in the banner to see a list of controls with links to related release updates.

**Where:** This change applies to Lightning Experience and Salesforce Classic in all editions. It’s available only in orgs that have active MFA or step-up authentication extensions. The banner appears on all pages that users access in Salesforce, provided that they have the required permissions.

**When:** This banner is available starting in November 2026. It appears 30 days before your extension is set to expire. If you request another extension for 90 days, the control disappears from the banner until 30 days before your new enforcement date. If you dismiss the banner, it remains hidden, even if the 30-day countdown starts for a control.

**Who:** The banner is visible only to users with the Author Apex, Customize Application, Modify All Data, or View All Data permissions.

**How:** The banner reads "Review and complete security-related release updates enforced within the next 30 days. View updates."

![Banner to alert users about security-related release updates enforced within the next 30 days](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/security_extension_banner.png)

To see a list of the controls that apply to your org and the enforcement dates, click **View updates**. To manage the release update, click the name of the control. Here’s a list of controls and release updates:

- Identity Verification for Report Exports: [Finish Preparing for Step-Up Authentication Enforcement on Report Exports (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_extension_step_up_exports.htm&release=264.0.0&type=5 "To help protect your org's data from unauthorized exfiltration, Salesforce requires users to complete a step-up authentication challenge when they export reports. This release update applies only to orgs that received an extension for step-up authentication enforcement. Make sure that your users have a verification method and that they know what to expect when step-up authentication is enforced. If you need more time, you can request another extension with the self-service tool in this release update. This update is available starting in November 2026.")
- Multi-Factor Authentication (MFA) for All Users: [Finish Preparing for MFA Enforcement for All Employee Users (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_extension_mfa_enforcement.htm&release=264.0.0&type=5 "To help protect your org from security threats such as phishing, credential stuffing, and account takeovers, Salesforce requires multi-factor authentication (MFA) for all employee logins, including direct UI and Single Sign-On (SSO). This release update applies only to orgs that received an extension for MFA enforcement. Make sure that your users know what to expect when your org reaches the extension deadline and MFA is enforced. If you need more time, you can request another extension with the self-service tool in this release update. This update is available starting in November 2026.")
- Multi-Factor Authentication (MFA) for Exempt Users: [Finish Preparing for MFA Enforcement for Previously Exempt Users (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_extension_mfa_exempt_users.htm&release=264.0.0&type=5 "To help protect your org from security threats such as phishing, credential stuffing, and account takeovers, Salesforce requires multi-factor authentication (MFA) for all employee logins, including direct UI and single sign-on (SSO). This release update applies only to orgs that received an extension to use the “Waive Multi-Factor Authentication for Exempt Users” permission. Make sure that these users know what to expect when their exemption ends. If you need more time, you can request another extension with the self-service tool in this release update. This update is available starting in November 2026.")
- Phishing-Resistant MFA for Administrators: [Finish Preparing for Phishing-Resistant MFA Enforcement for Privileged Users (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_extension_phishing_resistant_mfa.htm&release=264.0.0&type=5 "To help protect your org's most privileged accounts from phishing and account takeover risks, Salesforce requires phishing-resistant multi-factor authentication (MFA) for users with the System Administrator profile or privileged permissions. This release update applies only to orgs that received an extension for phishing-resistant MFA enforcement. Make sure that your privileged users know what to expect when your org reaches the extension deadline and phishing-resistant MFA is enforced. If you need more time, you can request another extension with the self-service tool in this release update. This update is available starting in November 2026.")

#### See Also

- [_Salesforce Help_: Request an Extension for a Release Update](https://help.salesforce.com/s/articleView?id=xcloud.release_updates_extension.htm&language=en_US)
- [_Knowledge Article_: Prepare for MFA Enforcement for All Employee Users](https://help.salesforce.com/s/articleView?id=005321561&type=1&language=en_US)
- [_Knowledge Article_: Prepare for Phishing-Resistant MFA Enforcement for Privileged Users including Admins](https://help.salesforce.com/s/articleView?id=005321563&type=1&language=en_US)
- [_Knowledge Article_: Prepare for the Upcoming Salesforce Step-up Authentication Requirements on Report Actions](https://help.salesforce.com/s/articleView?id=005321566&type=1&language=en_US)