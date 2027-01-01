---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8bc6f90df779002599a31d5c1ca9a6766042ce96dabbd6faea4b59398d992fb6
title: Multifactor Authentication for Account Manager
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_account_manager_verify_with_mfa.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_verify_with_mfa.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 57d9b4596e3c0fb9b056479b1199cbb0a18a92cd9c7c9ff889abfc0649f81fe5
description: Multifactor authentication (MFA) is a simple, effective mechanism for enhancing login security and safeguarding your users' accounts against security threats. MFA is part of the B2C Commerce login experience and can't be turned off.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Multifactor Authentication for Account Manager

Multifactor authentication (MFA) is a simple, effective mechanism for enhancing login security and safeguarding your users' accounts against security threats. MFA is part of the B2C Commerce login experience and can't be turned off.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

MFA requires users to enter two or more pieces of evidence – or factors – to prove they're who they say they are. One factor is something a user knows, such as their username and password combination. Other factors are verification methods that a user has in their possession, such as an authenticator app or security key. Tying user access to multiple, different types of identity verifiers decreases the risk of account compromise.

Account Manager asks you to verify your identity using a supported verification method. If you have multiple verification methods registered, Account Manager opens the last used method. If you want to verify your identity with another registered verification method, you can choose another verification method.

Depending on the MFA verification method settings for your organization, you can choose between phishing-resistant methods and standard verification methods.

- **[Verification Methods for Account Manager Multifactor Authentication](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_verification_methods_for_mfa.htm&release=264.0.0&type=5)**  
    Account Manager supports phishing-resistant and standard verification methods for multifactor authentication (MFA). Each method confirms your identity when you log in to B2C Commerce applications.
- **[Types of Verification Methods for Multifactor Authentication in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_register_verification_methods_for_mfa.htm&release=264.0.0&type=5)**  
    Multifactor authentication (MFA) is an extra layer of protection beyond a single password.
- **[Register a Passkey or Security Key for MFA in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_register_a_passkey_for_identity_verification.htm&release=264.0.0&type=5)**  
    Register a passkey or a Fast Identity Online (FIDO) U2F or WebAuthn (FIDO2) security key as a verification method for multifactor authentication (MFA) logins to Account Manager.
- **[Connect Salesforce Authenticator for MFA in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_connect_salesforce_authenticator_for_identity_verification.htm&release=264.0.0&type=5)**  
    The Salesforce Authenticator App is a fast and easy verification method for multifactor authentication (MFA) logins. Register the app to connect it to your Account Manager account. To receive and approve push notifications sent to your mobile device, Salesforce Authenticator requires that you secure your mobile device with a security PIN or Face ID.
- **[Register a TOTP Authenticator App in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_verify_identity_with_totp_auth_app.htm&release=264.0.0&type=5)**  
    Register a third-party authenticator app, like Microsoft Authenticator or Google Authenticator, as a verification method for multifactor authentication (MFA) logins. The app generates a verification code called a time-based one-time password (TOTP).
- **[Remove Verification Methods for Multifactor Authentication in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_remove_verification_methods_for_mfa.htm&release=264.0.0&type=5)**  
    If you want to replace a multifactor authentication (MFA) verification method, you can remove registered methods from your Account Manager account.