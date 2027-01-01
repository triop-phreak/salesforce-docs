---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 67354691a2975debe30ab42f992c23f30f099c35557bfaee3c1a1ab963ac7fe3
title: Manage Passkeys and Security Keys With Ease
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_security_passkeys_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_passkeys_page.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 265fd58db4c15131d45553f825a25648f98d4796ff27ea5798e99c2d4ec0a572
description: It's now much easier to set up and manage phishing-resistant verification methods for passwordless login and multi-factor authentication (MFA). On the new Passkeys page in your personal settings, you can view your registered passkeys and security keys, set up new ones, and delete ones that you no longer use.
products:
  - Cross Cloud
release: "262"
---
# Manage Passkeys and Security Keys With Ease

It's now much easier to set up and manage phishing-resistant verification methods for passwordless login and multi-factor authentication (MFA). On the new Passkeys page in your personal settings, you can view your registered passkeys and security keys, set up new ones, and delete ones that you no longer use.

**Where:** This change is available in Salesforce Classic in all editions.

**Why:** This change improves the MFA method registration experience for you and your users. Salesforce started enforcing MFA requirements in June 2026: [MFA for all internal users](https://help.salesforce.com/s/articleView?id=005321561&type=1&language=en_US) and a stricter requirement for [phishing-resistant MFA for privileged users](https://help.salesforce.com/s/articleView?id=005321563&type=1&language=en_US). For direct Salesforce logins, passkeys and security keys are the most secure, easiest, and fastest way to satisfy these requirements.

For the best login experience, [enable passwordless login with passkeys](https://help.salesforce.com/s/articleView?id=xcloud.identity_passkey_login_enable.htm&language=en_US), which satisfies the MFA requirement. Users can log in by simply entering their username and then using their passkey or security key.

**How:** Go to your [personal settings](https://help.salesforce.com/s/articleView?id=xcloud.usersetup_my_settings.htm&language=en_US). Enter Passkeys in the Quick Find box, and then select **Passkeys**.

![Passkeys page in Personal Settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/security_passkeys_page.png)

If you click **Passkeys** and get a blank page, try [switching to Salesforce Classic](https://salesforce.vidyard.com/watch/ce6K2VzisWo2TSXddCayCM) or clearing your browser cookies.

If you can't see this page in your personal settings menu, check these settings on the [Identity Verification page in Setup](https://help.salesforce.com/s/articleView?id=xcloud.security_auth_setup_identity_verification.htm&language=en_US).

- **Let users verify their identity with a built-in authenticator (passkey) such as Touch ID or Windows Hello**—required to set up passkeys.
- **Let users verify their identity with a physical security key (passkey) such as U2F or WebAuthn**—required to set up security keys.

Previously, the only place to manage passkeys and security keys was the Advanced User Details page in your personal settings. You can still use that page, but the Passkeys page provides a better experience.