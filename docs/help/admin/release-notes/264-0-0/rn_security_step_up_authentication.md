---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 83379a6ac2711cd6b4e1a5a47fb6f562e4c1650fc913227a694787b4dbc16510
title: Enable Step-Up Authentication for Sensitive Security Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_security_step_up_authentication.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_step_up_authentication.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c9657a408d85367336c3cee5826fd089d85c9ce0277a9be78e53353092a1ed11
description: Protect sensitive security settings by requiring users to verify their identity to access them, even if the user recently logged in with multi-factor authentication (MFA). Enable step-up authentication for access to password policies, user details, login access policies, and more settings. Choose which operations trigger a step-up challenge and how long a verification stays valid. Step-up authentication for security settings is recommended, but not required.
products:
  - Cross Cloud
release: "264"
---
# Enable Step-Up Authentication for Sensitive Security Settings

Protect sensitive security settings by requiring users to verify their identity to access them, even if the user recently logged in with multi-factor authentication (MFA). Enable step-up authentication for access to password policies, user details, login access policies, and more settings. Choose which operations trigger a step-up challenge and how long a verification stays valid. Step-up authentication for security settings is recommended, but not required.

**Where:** This change applies to Lightning Experience and Salesforce Classic in All Editions.

**When:** This change is available in sandboxes on a rolling basis starting in October 2026. It’s scheduled to be available in production environments starting in November 2026. The production availability date is subject to change.

**Why:** Step-up authentication helps you protect sensitive security operations such as managing single sign-on settings, connected apps, and password policies. Users verify their identity with a registered MFA method, such as a passkey, Salesforce Authenticator, or a one-time password app. Users without a registered MFA method, such as single sign-on users, receive a one-time passcode (OTP) by email or SMS. After the first challenge, users can complete sensitive operations without verifying again until the step-up authentication period expires. The default period is 120 minutes. To prompt users more often, set a shorter period.

**How:** Enable step-up authentication on the Identity Verification page in Setup. For more information, including a list of all settings, see [Require Step-Up Authentication for Sensitive Operations](https://help.salesforce.com/s/articleView?id=xcloud.security_step_up_authentication.htm&language=en_US) in Salesforce Help.

Keep these considerations in mind:

- Step-up authentication is supported only for actions that you complete in the Setup UI. It isn't supported for API calls.
- Users with profile login IP restrictions are excluded from step-up authentication if their IP address hasn't changed since they logged in. They're also excluded if the setting “Enforce login IP ranges on every request” is enabled in Session Settings.

#### See Also

- [_Salesforce Help_: Require Step-Up Authentication for Sensitive Operations](https://help.salesforce.com/s/articleView?id=xcloud.security_step_up_authentication.htm&language=en_US)