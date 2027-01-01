---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ab252c0be5b0d4ff0b78ec857c11df26e38729395e6882972ec8e162049e127
title: Register a Passkey or Security Key for MFA in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_account_manager_register_a_passkey_for_identity_verification.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_register_a_passkey_for_identity_verification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5dcf8238bde37744df7f33bcf3fd8c55054c94a38dcdeef11860b80800747460
description: Register a passkey or a Fast Identity Online (FIDO) U2F or WebAuthn (FIDO2) security key as a verification method for multifactor authentication (MFA) logins to Account Manager.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Register a Passkey or Security Key for MFA in B2C Commerce

Register a passkey or a Fast Identity Online (FIDO) U2F or WebAuthn (FIDO2) security key as a verification method for multifactor authentication (MFA) logins to Account Manager.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

A passkey uses FIDO2/WebAuthn to bind your credentials to Account Manager, so an attacker can't reuse them on a spoofed site. A passkey can be device-bound (stored only on the device that created it) or synced across the devices where you're signed in with the same platform account, depending on the operating system, browser, and password manager you use.

You can register the same security key with multiple service providers and multiple Salesforce orgs and accounts. You can also register one key per account.

Have your passkey device or security key ready before you begin. If you wait too long at the prompt, your registration attempt can time out.

Depending on your organization's MFA settings, register a passkey or security key in one of these ways:

- If your organization requires a passkey or security key as your only verification method, the login prompt opens the registration directly. Skip step 1.
- If your organization requires a passkey, a security key, or another method at your next login, click **Passkey** or **Security Key** at the login prompt.
- If you're logged in and your organization allows multiple methods, click **Add** next to **Multi-Factor Verification** in Account Information, and choose **Passkey** or **Security Key**.

1. Choose **Passkey** or **Security Key**.
2. Complete the prompt for the method you chose.
    
    - **Passkey**: At the browser prompt, choose where to save the passkey. Depending on your device and browser, you can save it to this device, to a phone or tablet, to a hardware security key, or to a supported password manager. Follow the on-screen instructions. Then unlock the passkey with the method you set up on the device or authenticator, such as a biometric (Touch ID, Face ID, or Windows Hello), a device PIN, or a pattern.
    - **Security key**: At the prompt, insert your security key into the appropriate port on your computer or mobile device. If it has a button, touch the button. Security keys aren't a biometric device, even though some have a button that requires your touch to activate the device.
3. Click **Continue** to dismiss the confirmation message.
    
    Now you're ready to use this identity verification method. Your device or security key generates the required credentials, and the browser passes them on to Salesforce to complete the verification. To help keep your account secure, we send you an email notification whenever a new identity verification method is added to your Account Manager account.

#### See Also

- [Types of Verification Methods for Multifactor Authentication in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_register_verification_methods_for_mfa.htm&release=264.0.0&type=5 "Multifactor authentication (MFA) is an extra layer of protection beyond a single password.")
- [Remove Verification Methods for Multifactor Authentication in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_remove_verification_methods_for_mfa.htm&release=264.0.0&type=5 "If you want to replace a multifactor authentication (MFA) verification method, you can remove registered methods from your Account Manager account.")