---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b9faa75000fc2ce113210af20c5470214d3b99ed75824d8476154008b71ae31f
title: Passwordless Login with Passkeys
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/identity_passkey_login.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.identity_passkey_login.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e5bbd1a51468bb46b7f9ae1d836b354f2c582df76da7aafbcd43cbd24d9b6fe6
description: Set up a fast, easy, and phishing-resistant login process for your employees. With passwordless login via passkeys, internal users log in by using a built-in authenticator (such as Touch ID or Windows Hello) or a security key.
products:
  - Security
release: "264"
---
# Passwordless Login with Passkeys

Set up a fast, easy, and phishing-resistant login process for your employees. With passwordless login via passkeys, internal users log in by using a built-in authenticator (such as Touch ID or Windows Hello) or a security key.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

## What Is a Passkey?

A passkey is a set of credentials that enable login with biometric methods, such as built-in authenticators, and security keys, such as U2F keys. Any time a user logs in using these methods, they're using a passkey. Behind the scenes, passkeys use public-key cryptography to securely authenticate users. Passkeys are based on the Fast IDentity Online (FIDO) standard. To learn more about how passkeys work, see the [FIDO documentation](https://www.passkeycentral.org/introduction-to-passkeys/how-passkeys-work).

## Benefits of Passkeys

- Improved Security—Passkeys have several security benefits, including resistance to phishing. To learn more about security for passkeys, see the [FIDO documentation](https://www.passkeycentral.org/introduction-to-passkeys/passkey-security).
- Convenience—Passkeys are more convenient for you and your users. With passkeys, users no longer have to keep track of long, complicated passwords. They can log in using a method that's easily available to them, like Touch ID on their device. Most of the time, it's faster to use a passkey than it is to type in a password. If you enable passkeys, you can expect fewer password resets and fewer login issues, saving time and resources for your company.

## Passkey Login Experience

The passkey login experience is slightly different depending on the login method.

Here's how it works with a built-in authenticator.

- (1) A user goes to the Salesforce login page and clicks on their saved username.
    
    ![Salesforce login page with a saved username](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/sso/saved_username_no_fields.png)
- (2) The user's browser prompts them to use their built-in authenticator. For example, they're prompted to use their fingerprint to complete Touch ID.
- (3) After using the built-in authenticator, the user is logged in to Salesforce.

Here's the login experience for security keys.

- (1) A user goes to the Salesforce login page and clicks on their saved username.
- (2) The user's browser prompts them to use their security key.
    - The security key can be a small physical device, such as a YubiKey, that the user keeps with them.
    - The user can also use another device, like their mobile phone, as a security key. With this method, the user uses their other device to scan a QR code, which prompts them to complete authentication. For example, they use their mobile phone to scan a QR code, and then complete authentication by using Face ID on their mobile phone.
- (3) After using the security key, the user is logged in to Salesforce.

## Passkey Requirements and Considerations

- Passkeys inherently use multiple factors to verify a user's identity, so they satisfy the [Salesforce multi-factor authentication (MFA) requirement](https://help.salesforce.com/s/articleView?id=000396727&type=1&language=en_US). When a user logs in with a built-in authenticator or security key, they aren't prompted to provide another factor for authentication. For more information about passkeys and MFA, see the [FIDO documentation](https://www.passkeycentral.org/introduction-to-passkeys/passkey-security).
- A Salesforce admin must [enable passwordless login with passkeys](https://help.salesforce.com/s/articleView?id=xcloud.identity_passkey_login_enable.htm&release=264.0.0&type=5 "Set up passwordless login with passkeys so that your employees can log in by using a registered built-in authenticator or security key.").
- To log in with a passkey, a user must have a registered [Troubleshoot Passkey Issues](https://help.salesforce.com/s/articleView?id=xcloud.mfa_supported_verification_methods_bia.htm&release=264.0.0&type=5 "When employee users log in and register for multi-factor authentication (MFA), passkeys are the default option. Identify and resolve issues with passkey prompts, setup, login, and more.") or [Security Keys (Passkeys) for MFA](https://help.salesforce.com/s/articleView?id=xcloud.mfa_supported_verification_methods_securitykey.htm&release=264.0.0&type=5 "Security keys are physical passkeys. They're small, USB or NFC devices that are easy to use for multi-factor authentication (MFA) logins because there's nothing to install and no codes to enter. This type of method is a great option if users don't have a mobile device or if phones aren't allowed where your users work (such as a PCI-compliant service center). Security keys require a supported browser to act as an intermediary between the key and your Salesforce product. Popular security keys include the YubiKey from Yubico and the Titan Security Key from Google. Security keys satisfy the phishing-resistant MFA requirement for privileged users.").
- The user's username must be saved. Salesforce saves usernames if a user previously logged in and selected the "Remember me" checkbox on the login page.
    
    ![Salesforce login page with "Remember me" checkbox selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/remember_me_login_page.png)
- Passwordless login with passkeys isn't supported for Experience Cloud sites.
- When you enable passwordless login with passkeys, it's enabled for all internal users, as long as they meet the requirements of having a saved username and a registered built-in authenticator or security key. You can't disable it for specific users.

- **[Enable Passwordless Login with Passkeys](https://help.salesforce.com/s/articleView?id=xcloud.identity_passkey_login_enable.htm&release=264.0.0&type=5)**  
    Set up passwordless login with passkeys so that your employees can log in by using a registered built-in authenticator or security key.

#### See Also

- [Enable Passwordless Login with Passkeys](https://help.salesforce.com/s/articleView?id=xcloud.identity_passkey_login_enable.htm&release=264.0.0&type=5 "Set up passwordless login with passkeys so that your employees can log in by using a registered built-in authenticator or security key.")