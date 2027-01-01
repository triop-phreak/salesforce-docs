---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 76a9b1c40246ea5e7b8e9b4e421825a9146bf729fc5e1c0c9b0b3b9aaf441350
title: Block Direct Login for Single Sign-On Users Without Salesforce-Registered MFA (Release Update)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_security_block_direct_login.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_block_direct_login.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2568ed97f4f8f550a4a4bb4fd261dead12b8413b39ac540d5dcd0ccc3ab3cbc
description: Salesforce blocks direct login (username and password) for users who log in via single sign-on (SSO) and who haven’t registered a multi-factor authentication (MFA) method in Salesforce. This change affects orgs that use SSO and direct login. This update is available starting in December 2026. Salesforce enforces this update in sandboxes starting on January 7, 2027 and in production starting on February 4, 2027.
products:
  - Cross Cloud
release: "264"
---
# Block Direct Login for Single Sign-On Users Without Salesforce-Registered MFA (Release Update)

Salesforce blocks direct login (username and password) for users who log in via single sign-on (SSO) and who haven’t registered a multi-factor authentication (MFA) method in Salesforce. This change affects orgs that use SSO and direct login. This update is available starting in December 2026. Salesforce enforces this update in sandboxes starting on January 7, 2027 and in production starting on February 4, 2027.

**Where:** This change applies to Lightning Experience and Salesforce Classic in all editions.

**When:** Salesforce enforces this release update in sandboxes starting on January 7, 2027 and in production starting on February 4, 2027.

**Why:** Users who log in via SSO can log in directly with their username and password only if they have an MFA method registered on their Salesforce account. If users don’t have a registered MFA method, they can’t log in with their username and password. Users see an error that directs them to log in via SSO instead. Users who already have a registered MFA method aren’t affected.

When a user logs in via SSO, Salesforce automatically sets the Logged in via Single Sign-On field on the user’s account. If this user later tries to log in directly, Salesforce checks whether they have an MFA method registered on their account, such as a passkey. Only direct login through the user interface is affected. API logins continue to work.

This update improves security and helps prevent account takeovers.

**How:** To review this update, from Setup, in the Quick Find box, enter Release Updates, and then select **Release Updates**. For Block Direct Login for Single Sign-On Users Without Salesforce-Registered MFA, follow the testing and activation steps.

Identify users who don’t have a Salesforce-registered MFA method. For users who need direct login access, instruct them to register a Salesforce MFA method. For all other users, make sure that they know how to log in via SSO, and share the error message that they see after enforcement with your support team.

#### See Also

- [_Salesforce Help_: Help Users Register MFA Verification Methods for Direct Login](https://help.salesforce.com/s/articleView?id=xcloud.security_register_verification_methods.htm&language=en_US)
- [_Knowledge Article_: Security Change: Direct Login Blocked for SSO Users Who Haven't Registered MFA](https://help.salesforce.com/s/articleView?id=005465526&type=1&language=en_US)