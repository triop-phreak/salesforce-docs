---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 413618933d3732fc81c2e9874da288843f53eebc8c78552d38d5098f180a7800
title: Types of Verification Methods for Multifactor Authentication in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_account_manager_register_verification_methods_for_mfa.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_register_verification_methods_for_mfa.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff38d813c1e861264129aedf4d51dcce8faab37f65744c9bc8b6095c07656b4c
description: Multifactor authentication (MFA) is an extra layer of protection beyond a single password.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Types of Verification Methods for Multifactor Authentication in B2C Commerce

Multifactor authentication (MFA) is an extra layer of protection beyond a single password.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

With MFA, you enter multiple pieces of evidence – or factors – to prove your identity. The first factor is your username and password combination (something you know). Additional factors are verification methods that you have in your possession, such as an authenticator app or security key. MFA is required for all Account Manager users and can't be turned off. The first time you log in, you're prompted to register a verification method for MFA. The registration process connects the method you choose to your Account Manager account. You must supply a registered verification method each time you log in. Register additional methods at any time from your account information in Account Manager.

Depending on the verification methods that your organization enables, you can register phishing-resistant methods, standard verification methods, or both.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Register two or more methods so you have a backup if you forget or lose your primary method. Register different types of methods (such as a passkey and Salesforce Authenticator) or two instances of the same method type (such as two security keys or two different third-party TOTP authenticator apps).

## Phishing-Resistant Methods

Phishing-resistant methods use FIDO2/WebAuthn to bind your credentials to Account Manager, so an attacker can't reuse them on a spoofed site. Register a phishing-resistant method whenever your organization allows it.

- [Passkey](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_register_a_passkey_for_identity_verification.htm&release=264.0.0&type=5 "Register a passkey or a Fast Identity Online (FIDO) U2F or WebAuthn (FIDO2) security key as a verification method for multifactor authentication (MFA) logins to Account Manager.") (device-bound or synced across your devices)
- [Security key](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_register_a_passkey_for_identity_verification.htm&release=264.0.0&type=5 "Register a passkey or a Fast Identity Online (FIDO) U2F or WebAuthn (FIDO2) security key as a verification method for multifactor authentication (MFA) logins to Account Manager.") (FIDO2/WebAuthn or FIDO U2F)
- Built-in platform biometric authenticator, such as Touch ID, Face ID, or Windows Hello

## Standard Verification Methods

- [Salesforce Authenticator App](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_connect_salesforce_authenticator_for_identity_verification.htm&release=264.0.0&type=5 "The Salesforce Authenticator App is a fast and easy verification method for multifactor authentication (MFA) logins. Register the app to connect it to your Account Manager account. To receive and approve push notifications sent to your mobile device, Salesforce Authenticator requires that you secure your mobile device with a security PIN or Face ID.")
- [Third-party time-based one-time password (TOTP) authenticator apps](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_verify_identity_with_totp_auth_app.htm&release=264.0.0&type=5 "Register a third-party authenticator app, like Microsoft Authenticator or Google Authenticator, as a verification method for multifactor authentication (MFA) logins. The app generates a verification code called a time-based one-time password (TOTP)."), such as Google Authenticator or Microsoft Authenticator

#### See Also

- [Multifactor Authentication for Account Manager](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_verify_with_mfa.htm&release=264.0.0&type=5 "Multifactor authentication (MFA) is a simple, effective mechanism for enhancing login security and safeguarding your users' accounts against security threats. MFA is part of the B2C Commerce login experience and can't be turned off.")
- [Register a Passkey or Security Key for MFA in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_register_a_passkey_for_identity_verification.htm&release=264.0.0&type=5 "Register a passkey or a Fast Identity Online (FIDO) U2F or WebAuthn (FIDO2) security key as a verification method for multifactor authentication (MFA) logins to Account Manager.")
- [Connect Salesforce Authenticator for MFA in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_connect_salesforce_authenticator_for_identity_verification.htm&release=264.0.0&type=5 "The Salesforce Authenticator App is a fast and easy verification method for multifactor authentication (MFA) logins. Register the app to connect it to your Account Manager account. To receive and approve push notifications sent to your mobile device, Salesforce Authenticator requires that you secure your mobile device with a security PIN or Face ID.")
- [Register a TOTP Authenticator App in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_verify_identity_with_totp_auth_app.htm&release=264.0.0&type=5 "Register a third-party authenticator app, like Microsoft Authenticator or Google Authenticator, as a verification method for multifactor authentication (MFA) logins. The app generates a verification code called a time-based one-time password (TOTP).")
- [Remove Verification Methods for Multifactor Authentication in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_remove_verification_methods_for_mfa.htm&release=264.0.0&type=5 "If you want to replace a multifactor authentication (MFA) verification method, you can remove registered methods from your Account Manager account.")