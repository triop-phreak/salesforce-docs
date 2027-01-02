---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 26611b7649f22d72521d2a49801d773d6d1fe7024d3fca6ab1936552e5221d0f
title: Encryptor class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/android-native-classes-encryptor.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/android-native-classes-encryptor.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8e246b080ed98a618f90588613e15717be0bfd36c5cffac49f1635b555abf1ca
products:
  - Mobile App
---
# Encryptor class

The `Encryptor` helper class provides static helper methods for encrypting and decrypting strings using the hashes required by the SDK. It’s important for native apps to remember that all keys used by the Mobile SDK must be Base64-encoded. No other encryption patterns are accepted. Use the `Encryptor` class when creating hashes to ensure that you use the correct encoding.

Most `Encryptor` methods are for internal use, but apps are free to use this utility as needed. For example, if an app implements its own database, it can use `Encryptor` as a free encryption and decryption tool.
