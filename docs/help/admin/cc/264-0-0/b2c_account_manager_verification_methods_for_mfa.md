---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2368ad4b766c664f3780bbf3da3acda52226412157d6d81e83c845d8cf0cbc43
title: Verification Methods for Account Manager Multifactor Authentication
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_account_manager_verification_methods_for_mfa.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_verification_methods_for_mfa.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04e512b47c1f63e24dadf90aed5273625bd45d2c1ac8f253bc1c7f539e7b4061
description: Account Manager supports phishing-resistant and standard verification methods for multifactor authentication (MFA). Each method confirms your identity when you log in to B2C Commerce applications.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Verification Methods for Account Manager Multifactor Authentication

Account Manager supports phishing-resistant and standard verification methods for multifactor authentication (MFA). Each method confirms your identity when you log in to B2C Commerce applications.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

To use a verification method, first register it with your Account Manager account. See [Types of Verification Methods for Multifactor Authentication in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_register_verification_methods_for_mfa.htm&release=264.0.0&type=5 "Multifactor authentication (MFA) is an extra layer of protection beyond a single password.").

## Phishing-Resistant Methods

Phishing-resistant methods use FIDO2/WebAuthn to bind your credentials to Account Manager, so an attacker can't reuse them on a spoofed site.

**Passkey**

If you registered a passkey for your account, use the passkey to log in to B2C Commerce applications. At the prompt, unlock your device or authenticator with the method you set up (biometric such as Touch ID, Face ID, or Windows Hello, a device PIN, or a pattern) to approve the sign-in. Passkeys can be device-bound or synced across the devices you've signed in to with the same platform account.

**Security Key**

If you registered a Fast Identity Online (FIDO) U2F or WebAuthn (FIDO2) compatible security key for your account, use the security key to log in to B2C Commerce applications. At the prompt, insert your security key into the appropriate port on your computer or mobile device. If it has a button, touch the button. Security keys aren't a biometric device, even though some have a button that requires your touch to activate the device.

**Platform Biometric Authenticator**

If your organization allows built-in platform authenticators, use the biometric sensor on your computer or mobile device (such as Touch ID, Face ID, or Windows Hello) to verify your identity at the prompt.

## Standard Verification Methods

**Salesforce Authenticator App**

If you connected the Salesforce Authenticator App (version 3 or later) to your account, use the app to log in to B2C Commerce applications. Account Manager sends a push notification to your mobile device. When you get the notification, open the app, verify the activity details, and tap **Approve** on your mobile device. Salesforce Authenticator also supports TOTP.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Keep the Salesforce Authenticator App on a secure mobile device. To secure the mobile device, use a PIN, Face ID, or Touch ID, as supported by the mobile device.

**One-Time Password Generator App**

If you connected a third-party authenticator app (such as Google Authenticator or Microsoft Authenticator) to your account, use it to log in to B2C Commerce applications. Use any authenticator app that generates a temporary code called a time-based one-time password (TOTP). The code value changes periodically. Account Manager asks you to enter the temporary code, and click **Verify**.