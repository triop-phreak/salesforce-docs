---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 420119de114c46eb132c14f6d8597d25f95d99bbaebb756a026767ce900e89b2
title: Finish Preparing for MFA Enforcement for Previously Exempt Users (Release Update)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_security_extension_mfa_exempt_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_extension_mfa_exempt_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 580131a99ab9b4b5bb80e8e322f04d24158ecf1f8fabf2cc605974093c99735c
description: To help protect your org from security threats such as phishing, credential stuffing, and account takeovers, Salesforce requires multi-factor authentication (MFA) for all employee logins, including direct UI and single sign-on (SSO). This release update applies only to orgs that received an extension to use the “Waive Multi-Factor Authentication for Exempt Users” permission. Make sure that these users know what to expect when their exemption ends. If you need more time, you can request another extension with the self-service tool in this release update. This update is available starting in November 2026.
products:
  - Cross Cloud
release: "264"
---
# Finish Preparing for MFA Enforcement for Previously Exempt Users (Release Update)

To help protect your org from security threats such as phishing, credential stuffing, and account takeovers, Salesforce requires multi-factor authentication (MFA) for all employee logins, including direct UI and single sign-on (SSO). This release update applies only to orgs that received an extension to use the “Waive Multi-Factor Authentication for Exempt Users” permission. Make sure that these users know what to expect when their exemption ends. If you need more time, you can request another extension with the self-service tool in this release update. This update is available starting in November 2026.

**Where:** This change applies to Lightning Experience and Salesforce Classic in all editions.

**When:** This release update is available in November 2026 in orgs that received an extension to use the “Waive Multi-Factor Authentication for Exempt Users” permission.

The enforcement date for this release update varies by org. To get your org’s enforcement date, check the enforcement date for the “Finish Preparing for MFA Enforcement for Previously Exempt Users” release update in Setup. If you need more time, you can postpone enforcement by requesting a one-time 90-day extension.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note The option to request an extension becomes available 60 days before enforcement. If the enforcement date is more than 60 days away, Salesforce shows “Extension currently unavailable.”

**Why:** Salesforce requires MFA for all user logins, including direct UI and SSO. Users with privileged access must use a phishing-resistant method, such as a passkey. This org received an extension to exempt specific users from MFA and phishing-resistant MFA enforcement. While the extension is active, you can exempt users by assigning the “Waive Multi-Factor Authentication for Exempt Users” permission. This release update reflects the updated enforcement date when the permission no longer exempts these users. Requiring MFA for all users helps mitigate account takeover risks from stolen credentials, credential stuffing, and phishing.

When your extension expires, the “Waive Multi-Factor Authentication for Exempt Users” permission no longer exempts users from MFA and phishing-resistant MFA. Salesforce requires previously exempt users to complete MFA to log in. Privileged users must use a phishing-resistant method, such as a passkey. Non-privileged users can use either phishing-resistant or standard-strength MFA, such as Salesforce Authenticator. A privileged user is any user with the System Administrator profile or the Author Apex, Customize Application, Modify All Data, or View All Data user permission. Any other user is non-privileged.

Salesforce also removes the API field for this permission, PermissionsBypassMFAForUiLogins, from the PermissionSet and Profile objects. After Salesforce removes the field, references to its API name result in compilation errors that can block package installs or upgrades.

After enforcement, users experience this at login:

- Direct login: After entering their username and password, users must complete MFA by using a registered verification method. If the user doesn't have a method, Salesforce prompts them to set one up.
- SSO: Salesforce checks whether the user already completed MFA by using an approved method from the identity provider. If not, Salesforce follows the same process as for direct login.
- Integrations: Connected apps and external client apps that use OAuth web server or hybrid token flows require users to log in to the Salesforce UI to authorize. This login is subject to MFA. Apps that use JWT bearer or client credentials flows are unaffected.

This change targets UI-based logins only. API logins are unaffected.

**How:** To review this update, from Setup, in the Quick Find box, enter Release Updates, and then select **Release Updates**. For Finish Preparing for MFA Enforcement for Previously Exempt Users, follow the testing and activation steps.

Identify users who are assigned the “Waive Multi-Factor Authentication for Exempt Users” permission and make sure that they're prepared for MFA enforcement. To avoid lockouts, encourage them to set up a passkey or another Salesforce-registered MFA method, even if they typically log in via SSO. Audit your integrations and metadata, and remove all references to the PermissionsBypassMFAForUiLogins field on the PermissionSet and Profile objects. If you need more time, request a self-service extension on the release update.

#### See Also

- [_Salesforce Help_: Request an Extension for a Release Update](https://help.salesforce.com/s/articleView?id=xcloud.release_updates_extension.htm&language=en_US)
- [_Knowledge Article_: Prepare for MFA Enforcement for All Employee Users](https://help.salesforce.com/s/articleView?id=005321561&type=1&language=en_US)
- [_Salesforce Help_: Help Users Register MFA Verification Methods for Direct Login](https://help.salesforce.com/s/articleView?id=xcloud.security_register_verification_methods.htm&language=en_US)
- [_Salesforce Help_: Set Up MFA with an SSO Identity Provider](https://help.salesforce.com/s/articleView?id=xcloud.mfa_sso_use_thirdparty_steps.htm&language=en_US)
- [_Salesforce Help_: Complete MFA Challenges for Automation Users](https://help.salesforce.com/s/articleView?id=xcloud.mfa_automation_totp.htm&language=en_US)