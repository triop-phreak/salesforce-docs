---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 522fbd02a443232eaf1dc48bc0a7bb41c4ab43e63cd199e2d0e4abff4d8c914c
title: VerificationMethod Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-auth/verificationmethod/apex-enum-auth-verificationmethod.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-enum-auth-verificationmethod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5f1b41ffebfd0bed2734c0531ad0bbf09c128e001ec4473f5ac89b428d264c98
products:
  - Salesforce Platform
---

# VerificationMethod Enum

Contains the different ways users can identify themselves when logging in. You can use it to implement mobile-centric passwordless login pages and to self-register (and deregister) verification methods.

## Usage

The enum value is an argument in [`System.Site.passwordlessLogin`](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/site/apex-classes-sites.md#passwordlessloginuserid-methods-starturl), [`System.UserManagement.registerVerificationMethod`](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/usermanagement/apex-class-system-usermanagement.md#registerverificationmethodmethod-starturl), and [`System.UserManagement.deregisterVerificationMethod`](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/usermanagement/apex-class-system-usermanagement.md#deregisterverificationmethoduserid-method) methods. The value indicates the method used to verify a user’s identity.

## Enum Values

The following are the values of the `Auth.VerificationMethod` enum.

|Value|Description|
|-----|-----------|
|`BUILT_IN_AUTHENTICATOR`|Identity verified with a built-in authenticator.|
|`EMAIL`|Identity verified with a verification code sent in an email message.|
|`PASSWORD`|Identity verified with a password.|
|`SALESFORCE_AUTHENTICATOR`|Identity verified by Salesforce Authenticator.|
|`SECURITY_KEY`|Identity verified by a WebAuthn-compatible physical security key. Includes all security keys registered or used after Summer ’22.|
|`SMS`|Identity verified with a verification code sent via SMS message.|
|`TOTP`|Identity verified with a time-based one-time password (TOTP).|
|`U2F`|Identity verified by a U2F physical security key, such as a YubiKey.<br/>For U2F security keys registered or used after Summer ’22, use SECURITY_KEY instead.|

