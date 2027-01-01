---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0fbf2fd20be6e0caeafb9d51619276592660802b4724723993efe15210ef1eb6
title: Lightning Login for Password-Free Login Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_lightning_login_for_password_free_logins.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_lightning_login_for_password_free_logins.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1eb741bf0637717d0bfe8ff5520af9ba5e6ded897bbd4f9ec8ba18810db4e478
description: The control objective of restricting Lightning Login to only users with the specific "Lightning Login User" permission is to make sure that passwordless authentication is deployed as a privileged, granular access method rather than an org-wide default.
products:
  - Security
release: "264"
---
# Lightning Login for Password-Free Login Control

The control objective of restricting Lightning Login to only users with the specific "Lightning Login User" permission is to make sure that passwordless authentication is deployed as a privileged, granular access method rather than an org-wide default.

## Control Name

Lightning Login for Password-Free Login

## Recommended Configuration

When lightning login is enabled, allow only for users with the Lightning Login User Permission configured in the user profile: Setup Lightning Login restriction.

On the Session Settings Setup page, in the Lightning Login section, if **Allow Lightning Login** is selected, select **Allow only for users with the Lightning Login User permission**.

## Control Overview

The control objective of restricting Lightning Login to only users with the specific "Lightning Login User" permission is to ensure that passwordless authentication is deployed as a privileged, granular access method rather than an org-wide default. This makes sure that only authorized personnel who have been vetted and assigned the appropriate security profile can bypass traditional password entry, thereby minimizing the attack surface and preventing unauthorized or accidental enrollment in biometric-based authentication by the general user population. This is reduced when SSO is implemented, however, as SSO may not be applied to all profiles, when Lightning Login is enabled, profiles that are not configured with Enable SSO, will have Lightning Login Enabled.

## Security Risk If Not Configured

Increased risk of access by unauthorized attacker who has temporarily compromised a user's session to link a rogue device, creating a persistent, high-assurance path that bypasses traditional password policies and makes the account significantly harder to re-secure.

## Threat Scenarios

An attacker who has briefly hijacked a user’s session—or a malicious insider on an unattended laptop—enrolls their own biometric-capable device for Lightning Login because the feature is not restricted by specific user permissions. Once enrolled, the attacker can bypass all future password prompts to gain persistent, high-speed access to the Salesforce org, effectively creating a permanent, untraceable backdoor into sensitive data.

## Estimated CVSS Score Range

Critical (9.0–10.0).

## Risk Impact Considerations

Risk severity depends on the user population size and access privileges granted upon login.

## Higher Risk When

- Centralized user authentication (such as SSO) is not in place
- User identity verification is not in place (MFA or others)
- For admin users, the break glass account is not managed in a secured Vault

## Low or No Risk When

When Lightning Login at the org level is not enabled This control can be considered low risk when one or more of the following are implemented:

- MFA Enforcement or identity verification is in place: MFA is enforced for Salesforce users
- SSO is in place for all users: Centralized authentication is in enforced for all user profiles
- Break Glass account is protected: Admin users accounts are excluded from SSO, but secured in a Privileged Account Management Vault
- IP Login Restriction at the network layer: IP Login restriction for users with privileges to modify the setup

## Business and Integration Considerations

Customers should evaluate users that can login using credentials and minimize direct login with credentials.

## Recommended Remediation

Enforce lightning login restriction to authorized users with Lightning Login permission.

## Security Health Review Guidance

Security Health Review evaluates the Lightning Login setup ensuring that when enabled, the lightning login is configured to allow only authorized users or users with the lightning login permission. In alignment with zero trust and least privilege practices to secure the platform.

#### See Also

- [Enable Lightning Login](https://help.salesforce.com/s/articleView?id=xcloud.security_ll_enable.htm&release=264.0.0&type=5 "Enable Lightning Login to give your users the enhanced speed, convenience, and security of password-free logins. After enabling Lightning Login and assigning the required permission to your users, encourage them to individually enroll in this password-free login feature.")
- [Enroll in Lightning Login](https://help.salesforce.com/s/articleView?id=xcloud.security_ll_enroll.htm&release=264.0.0&type=5 "Enroll in Lightning Login so that you can enjoy the enhanced speed, convenience, and security of password-free logins.")