---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b6e818fe5af6b8f80d4bcb39d220b82f6de7f79ca424cec4383088182964ddc
title: Multi-Factor Authentication FAQ for Marketing Cloud Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_mfa_faq_main.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_mfa_faq_main.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 87cdc0bed74adf91cc47bf6856be09ae82b8987978c1083ae058531e3d4f18b8
description: Review some answers to common questions about multi-factor authentication (MFA) in Marketing Cloud Engagement.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Multi-Factor Authentication FAQ for Marketing Cloud Engagement

Review some answers to common questions about multi-factor authentication (MFA) in Marketing Cloud Engagement.

MFA is required for all users who access your Salesforce products. It can’t be turned off. To learn more about this requirement, see the [Salesforce Multi-Factor Authentication FAQ](https://help.salesforce.com/s/articleView?id=000396727&type=1&language=en_US).

## Can I Turn Off MFA?

Multi-factor authentication (MFA) is part of the standard login process. It can't be disabled.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)

Note

If MFA hasn’t been enforced for your tenant, enable it as soon as possible. See [Manage Multi-Factor Authentication (MFA)](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_mfa_transition.htm&release=264.0.0&type=5 "Prevent unauthorized access to Marketing Cloud Engagement by implementing MFA in your account. All users and admins must authenticate by using an MFA method.") for more information.

## How Does MFA Apply in Accounts That Use Single Sign-On (SSO)?

To use MFA with SSO, your SSO identity provider must send Authentication Methods Reference (AMR) or Authentication Context Class Reference (ACR) signals, which prove that MFA was used. For more information about configuring your SSO implementation to use these signals, contact your identity provider.

Admins are required to log in using a PR-MFA method, regardless of whether they use SSO or a standard login. PR-MFA methods include passkeys, platform authentication, or hardware keys. An admin is any user with the Marketing Cloud Administrator, Marketing Cloud Security Administrator, or Email Studio Administrator role, or that has the **Administration** | **Account** | **Update Account and Security Settings** permission.

If your identity provider can’t send the AMR or ACR signals, Marketing Cloud Engagement asks users to enroll in its own MFA system. See [Marketing Cloud MFA for SSO Users](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_mfa_sso_users.htm&release=264.0.0&type=5 "Turn on Marketing Cloud MFA to require multi-factor authentication (MFA) for single sign-on (SSO) users whose identity provider sends weak or missing MFA signals. It’s also a good practice to turn on Marketing Cloud MFA as a fallback option in case your identity provider stops sending strong MFA signals.").

## Which MFA Verification Methods Are Supported?

Marketing Cloud Engagement supports three types of multi-factor authentication (MFA) verification methods.

- The [Salesforce Authenticator](https://www.salesforce.com/solutions/mobile/app-suite/security/) mobile app
- Passkeys managed by a password manager
- Physical security keys that support [WebAuthn](https://webauthn.guide/) or [U2F](https://fidoalliance.org/specs/u2f-specs-master/fido-u2f-overview.html), such as [YubiKey](https://www.yubico.com/products/) from Yubico and [Titan Security Key](https://support.google.com/titansecuritykey/answer/9115487?hl=en) from Google
- Platform authentication systems such as Touch ID and Face ID on Apple devices, Biometrics on Android devices, and Windows Hello
- Time-based one-time passcode ([TOTP](https://datatracker.ietf.org/doc/html/rfc6238)) authenticator apps like [Google Authenticator](https://support.google.com/accounts/answer/1066447?co=GENIE.Platform%3DAndroid&hl=en), [Microsoft Authenticator](https://www.microsoft.com/en-us/security/mobile-authenticator-app), and [Authy](https://www.authy.com/)

An Engagement admin can also send a temporary verification code to any users who forget or lose their verification methods.

## Can I Register Multiple MFA Verification Methods?

Yes. In fact, it's a good idea to register at least two methods so you have a backup available if you lose or forget your primary method.

You can register all supported verification methods and use them to log in to Marketing Cloud Engagement. However, you can register only one method per verification method type. For example, you could register a single authenticator app and a single security key. At the verification prompt, choose another verification method to verify using an alternate verification method.

## Can I Use Email as an MFA Verification Method?

No, Salesforce doesn't support the use of email as a verification method for multi-factor authentication.

See [Configure MFA Verification for Marketing Cloud Engagement Logins](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_mfa_enable_account.htm&release=264.0.0&type=5 "Configure a multi-factor authentication (MFA) method to provide an additional layer of security for your Marketing Cloud Engagement account. MFA is required for all users and can’t be turned off. The first time you log in to your account, you must register an MFA verification method. On all subsequent logins, you must log in using MFA.") for the methods that are supported.

## Does MFA Affect API Integrations?

No. MFA affects authentication for users who log in to Marketing Cloud Engagement via their browser or the Engagement mobile app. MFA doesn’t affect REST or SOAP API requests.

## Does MFA Affect Identity Verification Setup?

MFA automatically replaces the Identity Verification security setting in Marketing Cloud Engagement. MFA is part of the Engagement login experience and can't be turned off. No additional steps are necessary to remove identity verification (IDV) from your account. If you're new to MFA, there are a few differences from IDV to be aware of.

- Engagement doesn’t allow accounts to bypass MFA, even when IP allowlisting is enabled.
- Engagement doesn’t support email or SMS as MFA verification methods.
- When MFA is enabled, it doesn’t apply for users logging in using single sign-on (SSO). To satisfy the MFA requirement if you use SSO, ensure that your SSO provider's MFA service is enabled.

## Does MFA Affect Marketing Cloud Connect or Distributed Marketing?

Marketing Cloud Connect and Distributed Marketing require that a user logs in via a browser during initial configuration. This interaction requires multi-factor authentication (MFA). After this setup, these applications keep tokens active via REST API, which doesn’t require additional MFA verification to run any automated process.

We recommend using an API user account for this connection. If the person in charge of maintaining this account leaves your company, we recommend resetting the password and [reauthenticating the API user account for a new token](https://help.salesforce.com/s/articleView?id=mktg.mc_co_connect_to_marketing_cloud.htm&language=en_US). An admin can send the new person in charge of maintaining this account [a temporary token for the MFA verification](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_mfa_temporary_code.htm&language=en_US). If you choose to use a specific person’s account to connect Marketing Cloud Connect and that person leaves your company, we recommend using a new account and reauthenticating the connection using a temporary MFA token.

## How Does MFA Affect the "Allow machines not on Allowlisted IP Addresses access" Setting?

MFA is part of the login experience and can't be disabled. If your account uses an IP allowlist to restrict logins to specified IP addresses, the "Allow machines not on Allowlisted IP Addresses access" setting isn't supported. Users can't log in if they try to access Engagement from an IP address that's outside the allowlist.

If the "Allow machines not on Allowlisted IP Addresses access" setting is selected for your account, update the IP allowlist to include all the IP ranges that users log in from. You can specify a wider range of addresses that apply only to user interface logins and use a limited range for API interactions.

## How Does MFA Impact the Mobile App?

Multi-factor authentication (MFA) applies to logins through the Mobile App, the same as other logins outside the mobile app. We recommend that users register MFA verification methods through a web application login.

## Are MFA Events Logged?

Yes, multi-factor authentication (MFA) events are logged. In Setup, click Multi-Factor Authentication, and select **View MFA Events**. Users can review MFA events specific to them. Admins can review MFA events for the entire tenant.

## Can I use All Supported Browsers with MFA?

If you’re using security keys for your multi-factor authentication (MFA) implementation, log in to Marketing Cloud Engagement from a browser that’s compatible with the WebAuthn or U2F standards. WebAuthn is supported in the latest versions of Chrome, Firefox, Microsoft Edge, and Safari. U2F is supported in the latest version of Chrome only. MFA doesn’t support the legacy (non-Chromium) version of Microsoft Edge.