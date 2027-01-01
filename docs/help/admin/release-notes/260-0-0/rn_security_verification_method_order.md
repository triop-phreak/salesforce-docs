---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eaa328c5f2d78972306b3b617298ee1df5de41440931a8a5bf1aa28f8c3f03b7
title: Verification Method Order Is Changed
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_security_verification_method_order.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_verification_method_order.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b5193afb60fb897ba22271a3088a168ace2011386d2af578a13755d50410460
description: 'Salesforce now uses this order of precedence for identity verification methods: built-in authenticators, security keys, Salesforce Authenticator, and third-party authenticator apps. Previously, this was the order of precedence: the Salesforce Authenticator mobile app, built-in authenticators, security keys, and third-party authenticator apps. This change affects verification method registration, multi-factor authentication (MFA), and device activation. As part of this change, we changed the "Show all verification method registration options instead of starting with Salesforce Authenticator" setting to "Show all verification method registration options instead of starting with built-in authenticators." The updated label is currently English-only. Translations are scheduled to be available in April 2026, but this is subject to change.'
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Verification Method Order Is Changed

Salesforce now uses this order of precedence for identity verification methods: built-in authenticators, security keys, Salesforce Authenticator, and third-party authenticator apps. Previously, this was the order of precedence: the Salesforce Authenticator mobile app, built-in authenticators, security keys, and third-party authenticator apps. This change affects verification method registration, multi-factor authentication (MFA), and device activation. As part of this change, we changed the "Show all verification method registration options instead of starting with Salesforce Authenticator" setting to "Show all verification method registration options instead of starting with built-in authenticators." The updated label is currently English-only. Translations are scheduled to be available in April 2026, but this is subject to change.

**Where:** This change applies to Lightning Experience and Salesforce Classic in all editions.

#### See Also

- [_Salesforce Help_: Manage Identity Verification Methods for Multi-Factor Authentication (Salesforce Orgs)](https://help.salesforce.com/s/articleView?id=xcloud.mfa_manage_verifiers.htm&language=en_US)
- [_Salesforce Help_: Methods for Verifying Your Identity](https://help.salesforce.com/s/articleView?id=xcloud.activating_computer.htm&language=en_US)
- [_Salesforce Help_: Register an Identity Verification Method for Salesforce Orgs](https://help.salesforce.com/s/articleView?id=xcloud.basics_identity_register_verifiers.htm&language=en_US)