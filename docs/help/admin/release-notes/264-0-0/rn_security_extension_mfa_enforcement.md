---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b5f6d9e4631e6f5b9d5af9f097320d3c19e2b05b2ac5c92048dbb23863dcb96
title: Finish Preparing for MFA Enforcement for All Employee Users (Release Update)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_security_extension_mfa_enforcement.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_extension_mfa_enforcement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: adc2ecf305991fe64d913d7555ea0b76954981f931efabec00d2d2a4c3847840
description: To help protect your org from security threats such as phishing, credential stuffing, and account takeovers, Salesforce requires multi-factor authentication (MFA) for all employee logins, including direct UI and Single Sign-On (SSO). This release update applies only to orgs that received an extension for MFA enforcement. Make sure that your users know what to expect when your org reaches the extension deadline and MFA is enforced. If you need more time, you can request another extension with the self-service tool in this release update. This update is available starting in November 2026.
products:
  - Cross Cloud
release: "264"
---
# Finish Preparing for MFA Enforcement for All Employee Users (Release Update)

To help protect your org from security threats such as phishing, credential stuffing, and account takeovers, Salesforce requires multi-factor authentication (MFA) for all employee logins, including direct UI and Single Sign-On (SSO). This release update applies only to orgs that received an extension for MFA enforcement. Make sure that your users know what to expect when your org reaches the extension deadline and MFA is enforced. If you need more time, you can request another extension with the self-service tool in this release update. This update is available starting in November 2026.

**Where:** This change applies to Lightning Experience and Salesforce Classic in all editions.

**When:** This release update is available in November 2026 in orgs that received an extension for MFA enforcement for all employee users.

The enforcement date for this release update varies by org. To get your org’s enforcement date, check the enforcement date for the “Finish Preparing for MFA Enforcement for All Employee Users” release update in Setup. If you need more time, you can postpone enforcement by requesting a one-time 90-day extension.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note The option to request an extension becomes available 60 days before enforcement. If the enforcement date is more than 60 days away, Salesforce shows “Extension currently unavailable.”

**Why:** Salesforce recently enforced MFA for all employee logins, including direct UI and SSO. This org received an extension, and this release update reflects the updated enforcement date for this org. Enforcing MFA for all employees helps mitigate account takeover risks from stolen credentials, credential stuffing, and phishing.

When your MFA extension expires, Salesforce requires all non-privileged employee users to complete MFA to log in. A non-privileged user is any user who doesn't have the System Administrator profile or the Author Apex, Customize Application, Modify All Data, or View All Data user permissions. After enforcement:

- Direct login: After entering their username and password, users must complete MFA by using a registered verification method. If the user doesn't have a method, Salesforce prompts them to set one up, starting with passkeys. Users can choose another verification method, but we recommend passkeys for stronger security.
- SSO: Salesforce checks whether the user already completed MFA by using a method from the identity provider. If not, Salesforce follows the same process as for direct login. To use your identity provider's MFA methods instead of Salesforce methods, set up your provider to send an approved authentication signal to Salesforce.
- Integrations: Connected apps and external client apps that use OAuth web server or hybrid token flows require users to log in to the Salesforce UI to authorize. This login is subject to MFA. Apps that use JWT bearer or client credentials flows are unaffected.
- Waive Multi-Factor Authentication for Exempt Users permission: This permission no longer exempts users from MFA.

This change targets UI-based logins only. API logins are unaffected. Privileged users have a stricter requirement to use phishing-resistant MFA, which has its own enforcement date.

**How:** To review this update, from Setup, in the Quick Find box, enter Release Updates, and then select **Release Updates**. For Finish Preparing for MFA Enforcement for All Employee Users, follow the testing and activation steps.

Make sure that your users know what to expect when MFA is enforced. To avoid lockouts, encourage all users to set up a passkey or another Salesforce-registered MFA method, even if they typically log in via SSO. If you need more time, request a self-service extension on the release update.

#### See Also

- [_Salesforce Help_: Request an Extension for a Release Update](https://help.salesforce.com/s/articleView?id=xcloud.release_updates_extension.htm&language=en_US)
- [_Knowledge Article_: Prepare for MFA Enforcement for All Employee Users](https://help.salesforce.com/s/articleView?id=005321561&type=1&language=en_US)
- [_Salesforce Help_: Help Users Register MFA Verification Methods for Direct Login](https://help.salesforce.com/s/articleView?id=xcloud.security_register_verification_methods.htm&language=en_US)
- [_Salesforce Help_: Set Up MFA with an SSO Identity Provider](https://help.salesforce.com/s/articleView?id=xcloud.mfa_sso_use_thirdparty_steps.htm&language=en_US)
- [_Salesforce Help_: Complete MFA Challenges for Automation Users](https://help.salesforce.com/s/articleView?id=xcloud.mfa_automation_totp.htm&language=en_US)