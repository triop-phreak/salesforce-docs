---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d00c08504f44377e5828d52ad0de70f2af470f8ca18ff21ed349564e658cd768
title: Supported Verification Methods in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_getstarted_security_mfa_methods.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_getstarted_security_mfa_methods.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f20dfa0ad5d29f7c4678f6b62393d06226ced6fac4dc14923acb9ecfe236b3e7
description: When a user logs in to Marketing Cloud Intelligence for the first time using Multi-Factor Authentication, the user must select at least one verification method. It’s recommended to provide users with several verification options.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Supported Verification Methods in Marketing Cloud Intelligence

When a user logs in to Marketing Cloud Intelligence for the first time using Multi-Factor Authentication, the user must select at least one verification method. It’s recommended to provide users with several verification options.

Email and SMS text messages aren’t allowed as a second factor for MFA.

Supported verification methods:

Salesforce Authenticator

A Salesforce mobile app that provides secure and fast MFA via push notifications. It’s highly recommended that users set up a PIN or biometric requirement on their mobile device to ensure that unauthorized parties can’t access Salesforce Authenticator. For more information, see the Salesforce Authenticator web page.

One-time password generator

A third-party authenticator app, such as Google Authenticator or Authy, that generates specific time-based, one-time passcodes that users enter when they log in.

Security key

A small physical device, such as a Yubikey or Google Titan Key, that users connect to their computers when logging in.

Built-in authenticator

A service, such as Windows Hello or Touch ID, that verifies a user’s identity with a fingerprint, iris, or facial recognition scan. This method is bound to a specific device, and users must register a built-in authenticator on each device that they log in from.

Recovery code

We recommend registering this method as a backup option only. Generates a list of 10 codes that you can copy or download. Each code can be used only once. This method doesn’t require additional devices.