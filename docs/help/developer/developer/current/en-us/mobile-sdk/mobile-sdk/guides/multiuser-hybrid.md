---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9f0e86f4c96ea19d5a01a16dcac3ec2d0426367ea2d714cb80b887d49a459bca
title: Hybrid APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/multiuser-hybrid.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/multiuser-hybrid.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a2bc14bd2fbf36940c8751f3dac00f3780a52c53ccd42971e05b36efece8f6c6
products:
  - Mobile App
---
# Hybrid APIs

Hybrid apps can enable multi-user support through Mobile SDK JavaScript APIs. These APIs reside in the `SFAccountManagerPlugin` Cordova-based module.

## SFAccountManagerPlugin Methods

Before you call any of these methods, you need to load the `sfaccountmanager` plug-in. For example:

```javascript
cordova.require("com.salesforce.plugin.sfaccountmanager").logout();
```

| Method Name      | Description                                                                                                               |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `getUsers`       | Returns the list of users already logged in.                                                                              |
| `getCurrentUser` | Returns the current active user.                                                                                          |
| `logout`         | Logs out the specified user if a user is passed in, or the current user if called with no arguments.                      |
| `switchToUser`   | Switches the application context to the specified user, or launches the account switching screen if no user is specified. |

Hybrid apps don’t need to implement a receiver for the multi-user switching broadcast event. This handler is implemented by the `SalesforceDroidGapActivity` class.


