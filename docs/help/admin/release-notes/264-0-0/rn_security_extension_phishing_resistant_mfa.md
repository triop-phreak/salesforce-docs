---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 63dab9b6a1c9c920ad496e7ed0280d8036176dab6b20651c3ab4de1ca0ec94d4
title: Finish Preparing for Phishing-Resistant MFA Enforcement for Privileged Users (Release Update)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_security_extension_phishing_resistant_mfa.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_extension_phishing_resistant_mfa.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 815ffcc29e08ab5ee10a27bef6af3bfbd76225206b7dd49ba648319931107b10
description: To help protect your org's most privileged accounts from phishing and account takeover risks, Salesforce requires phishing-resistant multi-factor authentication (MFA) for users with the System Administrator profile or privileged permissions. This release update applies only to orgs that received an extension for phishing-resistant MFA enforcement. Make sure that your privileged users know what to expect when your org reaches the extension deadline and phishing-resistant MFA is enforced. If you need more time, you can request another extension with the self-service tool in this release update. This update is available starting in November 2026.
products:
  - Cross Cloud
release: "264"
---
# Finish Preparing for Phishing-Resistant MFA Enforcement for Privileged Users (Release Update)

To help protect your org's most privileged accounts from phishing and account takeover risks, Salesforce requires phishing-resistant multi-factor authentication (MFA) for users with the System Administrator profile or privileged permissions. This release update applies only to orgs that received an extension for phishing-resistant MFA enforcement. Make sure that your privileged users know what to expect when your org reaches the extension deadline and phishing-resistant MFA is enforced. If you need more time, you can request another extension with the self-service tool in this release update. This update is available starting in November 2026.

**Where:** This change applies to Lightning Experience and Salesforce Classic in all editions.

**When:** This release update is available in November 2026 in orgs that received an extension for phishing-resistant MFA enforcement.

The enforcement date for this release update varies by org. To get your org’s enforcement date, check the enforcement date for the “Finish Preparing for Phishing-Resistant MFA Enforcement for Privileged Users” release update in Setup. If you need more time, you can postpone enforcement by requesting a one-time 90-day extension.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note The option to request an extension becomes available 60 days before enforcement. If the enforcement date is more than 60 days away, Salesforce shows “Extension currently unavailable.”

**Why:** Salesforce recently enforced phishing-resistant MFA for all users with the System Administrator profile or the Modify All Data, View All Data, Customize Application, or Author Apex permissions. This org received an extension, and this release update reflects the updated enforcement date for this org. Adopting a stronger security standard for privileged access provides better defense against sophisticated identity-based threats and helps ensure that privileged access remains exclusive to authorized users.

When your extension expires, Salesforce requires all privileged users to complete phishing-resistant MFA to log in. A privileged user is any user who has the System Administrator profile or the Author Apex, Customize Application, Modify All Data, or View All Data user permission. After enforcement:

- Direct login: Users must complete MFA by using a passkey, such as a fingerprint or facial scanner on your device, a physical security key, a device PIN or password, or a password manager. If the user doesn't have a registered passkey, Salesforce prompts them to create one.
- SSO: Salesforce checks whether the user already completed MFA by using an approved phishing-resistant method from the identity provider. If not, Salesforce follows the same process as for direct login. To use your identity provider's MFA methods, set up your provider to send an approved authentication signal to Salesforce.
- Integrations: Connected apps and external client apps that use OAuth web server or hybrid token flows require users to log in to the Salesforce UI to authorize. This login is subject to MFA. Apps that use JWT bearer or client credentials flows are unaffected.
- Waive Multi-Factor Authentication for Exempt Users permission: The behavior of the “Waive Multi-Factor Authentication for Exempt Users” permission can be affected by other extensions. For more information, see [MFA and Phishing-Resistant MFA Post-Enforcement Passkey Prompts and Extension Behavior](https://help.salesforce.com/s/articleView?id=005388907&type=1&language=en_US).

This change targets UI-based logins only. API logins are unaffected.

**How:** To review this update, from Setup, in the Quick Find box, enter Release Updates, and then select **Release Updates**. For Finish Preparing for Phishing-Resistant MFA Enforcement for Privileged Users, follow the testing and activation steps.

Identify users with privileged access and make sure that they have registered a passkey or that your SSO identity provider is configured to meet Salesforce's phishing-resistant MFA requirements. To avoid lockouts, encourage them to set up a passkey, even if they typically log in via SSO. If you need more time, request a self-service extension on the release update.

#### See Also

- [_Salesforce Help_: Request an Extension for a Release Update](https://help.salesforce.com/s/articleView?id=xcloud.release_updates_extension.htm&language=en_US)
- [_Knowledge Article_: Prepare for Phishing-Resistant MFA Enforcement for Privileged Users including Admins](https://help.salesforce.com/s/articleView?id=005321563&type=1&language=en_US)
- [_Salesforce Help_: Create a Passkey](https://help.salesforce.com/s/articleView?id=xcloud.register_built_in_authenticator.htm&language=en_US)
- [_Salesforce Help_: Set Up MFA with an SSO Identity Provider](https://help.salesforce.com/s/articleView?id=xcloud.mfa_sso_use_thirdparty_steps.htm&language=en_US)
- [_Salesforce Help_: Phishing-Resistant MFA Requirement for Privileged Users](https://help.salesforce.com/s/articleView?id=xcloud.mfa_phishing_resistant.htm&language=en_US)