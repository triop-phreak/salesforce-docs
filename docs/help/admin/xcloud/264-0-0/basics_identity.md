---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 806765df86b890c91c2e8252c137d748d7d817c980ac9e4c81d036da75b631dd
title: Verify Your Identity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/basics_identity.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.basics_identity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21882dca42ccd918d8fdfeec57797620e14e9a7f76a05841d4a6cc92a4593016
description: Use identity verification tools to secure and protect your data from unauthorized access.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Verify Your Identity

Use identity verification tools to secure and protect your data from unauthorized access.

- **[What Is Multi-Factor Authentication?](https://help.salesforce.com/s/articleView?id=xcloud.basics_identity_mfa.htm&release=264.0.0&type=5)**  
    Faced with rising threats like phishing attacks, credential stuffing, and account takeovers, we all want to keep our online accounts and data secure. Multi-factor authentication (MFA) is one of the easiest and most effective ways to do that because it requires multiple pieces of identity evidence each time you log in. MFA is so important, Salesforce requires it for all logins to the user interface.
- **[Methods for Verifying Your Identity](https://help.salesforce.com/s/articleView?id=xcloud.activating_computer.htm&release=264.0.0&type=5)**  
    To protect your user account and business data from unauthorized access, Salesforce requires multi-factor authentication (MFA) for an extra layer of security when you log in. In addition to entering your username and password, you’re also prompted to provide a verification method that helps prove your identity. You can register several types of verification methods for your account, including authenticator apps, built-in authenticators, and physical security keys. You can also use a registered verification method if you receive a device activation challenge because you’re logging in from a browser or IP address that Salesforce doesn’t recognize.
- **[Salesforce Authenticator](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_authenticator_overview.htm&release=264.0.0&type=5)**  
    Welcome to the Salesforce Authenticator mobile app. Salesforce Authenticator is the fastest and easiest way to complete multi-factor authentication (MFA) and other types of identity verification. Verify your identity with the tap of a finger while using any Salesforce product that requires MFA. You can also use the app with other online accounts that support time-based one-time password (TOTP) authenticator apps.
- **[Register an Identity Verification Method for Salesforce Orgs](https://help.salesforce.com/s/articleView?id=xcloud.basics_identity_register_verifiers.htm&release=264.0.0&type=5)**  
    Multi-factor authentication (MFA) is required for Salesforce logins. To access your account, you need a registered identity verification method that you provide after entering your username and password. When MFA is turned on, if you haven’t registered a method yet, you’re automatically prompted to do so at login. If you’re already logged in, you can register methods at any time. The registration process creates a connection between the chosen method and your Salesforce account. You can also use a registered verification method if you receive a device activation challenge for an unfamiliar login attempt.
- **[Verify Your Identity for Your Salesforce Org with a Temporary Code](https://help.salesforce.com/s/articleView?id=xcloud.user_temp_id_verif_code.htm&release=264.0.0&type=5)**  
    If you don’t have access to the verification method that you usually use for multi-factor authentication (MFA), ask your Salesforce admin to give you a temporary verification code. The code is valid for 1 to 24 hours. Your admin sets the expiration time, but you can expire the code early if you no longer need it.
- **[Recover Access if Your Verification Method Is Replaced, Gets Lost, or Stops Working (Salesforce Orgs)](https://help.salesforce.com/s/articleView?id=xcloud.basics_sec_id_ver_methods_rec_access.htm&release=264.0.0&type=5)**  
    There are situations that can affect your identity verification method so you’re not able to use it for multi-factor authentication (MFA) logins to your Salesforce account.
- **[Troubleshoot Login Issues](https://help.salesforce.com/s/articleView?id=xcloud.getstart_login.htm&release=264.0.0&type=5)**  
    Can’t log in? Forgot your username or password, or you’re locked out from too many login attempts? To resolve login problems, try these solutions.

#### See Also

- [Register a Third-Party Authenticator App as an Identity Verification Method for Salesforce Orgs](https://help.salesforce.com/s/articleView?id=xcloud.add_time-based_token.htm&release=264.0.0&type=5 "Register a third-party authenticator app so you can use it to verify your identity when logging in with multi-factor authentication (MFA) or if you receive a device activation challenge. Authenticator apps, such as Google Authenticator, Microsoft Authenticator, or Authy, generate verification codes that you enter in Salesforce to verify your identity. There are mobile apps, browser extensions, and desktop options such as most password managers. You can use any third-party product that generates time-based one-time password (TOTP) codes. The registration process sets up your authenticator app as a personal verification method by creating a connection between your Salesforce account and the app.")