---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 950e7af3a9707d8c06d2593e4be5bbfa4e4c1c059932c9ee194937b56ec42a1f
title: Passkeys for MFA
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/mfa_passkeys.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.mfa_passkeys.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d1bf93c9cd583083787bf8293aeed3733cda30b191dd6fb79f15533c2a454bef
description: Multi-factor authentication (MFA) verification is easy with a passkey (formerly known as built-in authenticator) service such as Windows Hello, Touch ID or Face ID, or a password manager. Users can quickly verify their identity with a fingerprint, iris, or facial recognition scan (or in some cases, with a PIN or password that the user sets up in their device's operating system). Passkeys provide secure, fast, easy login. They satisfy the phishing-resistant MFA requirement for privileged users.
products:
  - Security
release: "264"
---
# Passkeys for MFA

Multi-factor authentication (MFA) verification is easy with a passkey (formerly known as built-in authenticator) service such as Windows Hello, Touch ID or Face ID, or a password manager. Users can quickly verify their identity with a fingerprint, iris, or facial recognition scan (or in some cases, with a PIN or password that the user sets up in their device's operating system). Passkeys provide secure, fast, easy login. They satisfy the phishing-resistant MFA requirement for privileged users.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_important.png)

Important

Salesforce enforces MFA requirements in the summer of 2026. See these articles for more information and detailed rollout timelines.

- [Prepare for MFA Enforcement for All Employee Users](https://help.salesforce.com/s/articleView?id=005321561&type=1&language=en_US).
- [Prepare for Phishing-Resistant MFA Enforcement for Privileged Users including Admins](https://help.salesforce.com/s/articleView?id=005321563&type=1&language=en_US).

Passkeys are a great option if using a mobile authenticator app isn't viable. For example, consider this option for users who don't have a company-provided mobile device. And passkeys can make sense for PCI-compliant environments or situations where a user's work device doesn't have ports for a physical security key.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_important.png)

Important This type of verification method is tied to a user's specific device. If a user logs in from multiple computers (for example, a desktop workstation and a laptop), they must either set up synced passkeys or register a passkey on each device. If passkeys aren't supported on all of a user's systems, non-privileged users can also register an alternate verification method such as Salesforce Authenticator.

## Create a Passkey

For setup steps, see [Create a Passkey](https://help.salesforce.com/s/articleView?id=xcloud.register_built_in_authenticator.htm&language=en_US). If you need help with passkeys, see [Troubleshoot Passkey Issues](https://help.salesforce.com/s/articleView?id=xcloud.mfa_supported_verification_methods_bia.htm&release=264.0.0&type=5 "When employee users log in and register for multi-factor authentication (MFA), passkeys are the default option. Identify and resolve issues with passkey prompts, setup, login, and more.").

## Requirements and Considerations

- Passkeys are automatically enabled as a verification method for all users.
- After MFA enforcement, all users who don't meet MFA requirements see a prompt to create a passkey.
- Salesforce supports passkeys managed through a Password Manager or cloud keychain, provided it is FIDO2/WebAuthn-compliant.
- Before users can register a passkey with Salesforce, the service must be enabled on their device and set up to verify their identity via a biometric, PIN, or password.
- A user's device, operating system, and browser must support the FIDO2 Web Authentication (WebAuthn) standard. For more information, check out the [FIDO website](https://fidoalliance.org/fido2/fido2-web-authentication-webauthn/) and the [WebAuthn guide](https://webauthn.guide/).
- Passkeys aren't supported in non-Chromium versions of the Edge browser.
- Passkeys aren't available for Experience Cloud sites.
- Users accessing Salesforce through an API can't verify their identity with a passkey.
- Data Loader OAuth logins don't support the use of passkeys.
- Each user can register up to five passkeys.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note Passkeys are currently supported in these Salesforce products only: [All products built on the Salesforce Platform](https://help.salesforce.com/s/articleView?id=xcloud.mfa_supported_products.htm&release=264.0.0&type=5 "All products that are built on the Salesforce Platform provide multi-factor authentication (MFA) functionality at no additional cost. If you aren’t sure, use this topic to verify that your product is built on the Salesforce Platform."), Heroku, Marketing Cloud Intelligence, MuleSoft Anypoint Platform, and Tableau Cloud.

To learn more, see [FIDO2: Web Authentication (WebAuthn)](https://fidoalliance.org/fido2/fido2-web-authentication-webauthn/) or the documentation for your users' passkeys.

## Behind the Scenes

Registering a passkey creates a pair of private and public keys that are unique to the user's account. The private key is stored safely on the user's desktop or mobile device and is secured by the user's biometric data. The private key and the user's biometric data never leave the user's device and are never shared with Salesforce. When a user logs in to their account, the browser calls the device's operating system to launch the user's registered passkey. Depending on the user's browser and operating system, the user verifies their identity with a method like Touch ID, Face ID, or Windows Hello.

WebAuthn-compliant passkeys are resistant to phishing and man-in-the-middle attacks. A main reason is because a user's private key is bound to a domain associated with the user's account. For example, let's say a user is tricked into using a malicious site. When the site prompts the passkey to approve the login request, the authenticator recognizes that the site's domain isn't as expected and prevents the user from logging in.