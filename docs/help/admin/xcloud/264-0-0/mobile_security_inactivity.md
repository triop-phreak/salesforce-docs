---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 03fad804a7e29980a245f43c8b1d3ff78e9a31e277d2229e6ec7815bf94c4645
title: Inactivity Lock
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/mobile_security_inactivity.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.mobile_security_inactivity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9af5ed3e786739837452bf6f6cb8e1c590497bcbd3056385aa7226324637189d
description: Upon initial activation, Salesforce prompts the user to create an arbitrary passcode (if required by the org admin). The passcode is used to unlock the app after reboot, or an admin defined period of inactivity (1, 5, 10, or 30 minutes).
products:
  - Security
  - Mobile App
  - Cross Cloud
release: "264"
---
# Inactivity Lock

Upon initial activation, Salesforce prompts the user to create an arbitrary passcode (if required by the org admin). The passcode is used to unlock the app after reboot, or an admin defined period of inactivity (1, 5, 10, or 30 minutes).

The passcode lock protects lost or stolen devices that have their wireless connection disabled, and can’t have their OAuth token revoked.

## Passcode Strength and Storage

- Salesforce Mobile App for iOS: A PBKDF2 hash of the passcode is stored in the secure keychain, for passcode validation. The hashed passcode can be accessed only while the device is unlocked by the user (kSecAttrAccessibleWhenUnlockedThisDeviceOnly). The passcode is also used as a source of entropy for encryption operations within the app. Admins can configure the required passcode length through the Salesforce Connected App.
- Salesforce Mobile App for Android: PBKDF2 produced AES-256 encrypted key derived from a device unique Android ID and randomly generated string. Tokens (access and refresh) are stored in Android’s encrypted AccountManager. Admins can configure the required passcode length through the Salesforce Connected App.

An extra layer of security is provided when an admin enables passcode lock. Locally stored data is erased after 10 failed attempts at entering the passcode. Users are required to log in again to continue using the app.