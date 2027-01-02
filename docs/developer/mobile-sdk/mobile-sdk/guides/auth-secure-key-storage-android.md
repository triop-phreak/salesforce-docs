---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a5d7a1e629a884275c0cae65a539df4c754e75bffece2571b5a61fe3114a7bd0
title: Secure Key Storage in Android
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/auth-secure-key-storage-android.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/auth-secure-key-storage-android.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4c9cb8fa78bea33628c527a42ac27086f6ecf9fa5649b63b84f6786ebdbe8016
products:
  - Mobile App
---
# Secure Key Storage in Android

Mobile SDK encrypts data such as user identity tokens and SmartStore databases. In a normal workflow, the data protection pattern Mobile SDK uses is considered highly secure. However, “zero day” vulnerabilities can arise even in the most heavily guarded schemes. To stay ahead of hackers and malicious attacks, Mobile SDK reinforces its encryption with the highest standards Android supports.



For some time, Mobile SDK has used a symmetric key pair for its encryption tasks. Mobile SDK 7.1 and later adds another level of encryption on top of this scheme that takes advantage of the Android Keystore. Any device that meets the current Mobile SDK Android requirements can support Android Keystore. Keystore implementation is hardware-dependent and varies with Android API version, device manufacturer, and other factors.

To enhance security, Mobile SDK generates an asymmetric public-private key pair to encrypt its symmetric key pair. This asymmetric key pair, which uses RSA-2048 encryption, is stored in the Android Keystore. At runtime, Mobile SDK encrypts the symmetric key with the asymmetric public key and then stores the encrypted key in a SharedPreferences file. To decrypt customer data, the app asks Mobile SDK for the symmetric key. To access that key, Mobile SDK fetches the asymmetric private key from the Keystore and uses it to decrypt the contents of the SharedPreferences file. Mobile SDK then delivers the unencrypted symmetric key to the application.

## Upgrading Apps

Mobile SDK automatically upgrades its keys to the new encryption scheme. Behavior and usage of `getEncryptionKey()` is unchanged.

## See Also

- [“Android keystore system” at developer.android.com](https://developer.android.com/training/articles/keystore)

