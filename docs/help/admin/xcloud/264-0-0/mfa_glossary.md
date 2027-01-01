---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a903dbf0061c713e2bb294efb8545280a0f89aaa8740e109221a7cb6c7ba909
title: Multi-Factor Authentication Glossary
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/mfa_glossary.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.mfa_glossary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 85a10e14d1d346e278da8dd7fcb74d59ccea73c00942c8c832ea4f1a18911835
description: Familiarize yourself with common terminology related to multi-factor authentication (MFA) and the contractual MFA requirement.
products:
  - Security
release: "264"
---
# Multi-Factor Authentication Glossary

Familiarize yourself with common terminology related to multi-factor authentication (MFA) and the contractual MFA requirement.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_important.png)

Important

Salesforce enforces MFA requirements in the summer of 2026. See these articles for more information and detailed rollout timelines.

- [Prepare for MFA Enforcement for All Employee Users](https://help.salesforce.com/s/articleView?id=005321561&type=1&language=en_US).
- [Prepare for Phishing-Resistant MFA Enforcement for Privileged Users including Admins](https://help.salesforce.com/s/articleView?id=005321563&type=1&language=en_US).

Authentication

The process of validating that a user is who they say they are before they’re allowed to log into an account, perform an action, or access information.

Enforce MFA

When Salesforce enforces MFA for a Salesforce product, it becomes a permanent part of the product’s login process. During enforcement, Salesforce auto-enables MFA for any users who aren’t already using it for direct logins. At the same time, Salesforce removes the option for all customer users, including admins, to disable MFA.

Least Privilege

The idea that a user should have the fewest number of permissions necessary to do their job — and nothing more. This security principle limits the risk of a user accessing information or performing an action that shouldn’t be allowed given their role, limits the impact of user errors, and reduces the damage of compromised credentials during a security threat.

Multi-Factor Authentication (MFA)

A security measure used to increase protection for user account access. MFA requires users to present two or more pieces of evidence — or factors — during login to prove they’re who they say they are. These pieces of evidence must fall into at least two different categories (something a user knows, has, or is). A familiar example of MFA is the two factors needed to withdraw money from an ATM. To withdraw funds, you must first present your ATM card (something you have), and then you must enter your PIN (something you know). See also _Verification Method_.

Phishing-Resistant Verification Method

Phishing-resistant verification methods provide high assurance that users accessing Salesforce products are who they say they are. Salesforce supports two phishing-resistant verification methods: built-in authenticators and physical security keys. These methods both use passkeys. See also _Verification Method_.

Privileged User

Admins and users who have a high level of access to the application or sensitive data.

For products built on the Salesforce Platform, a privileged user is a Salesforce admin (defined as a user with both the Customize Application and Modify All Data user permissions) or a user with any of these user permissions: Customize Application, Manage Users, Modify All Data, or View All Data.

Register for MFA

The process each user goes through to connect an identity verification method to their Salesforce account so they can use the method to verify themselves when logging in. When MFA is enabled, users are required to register a method before they can log in. Users can register multiple methods so they have backup options in case they lose or forget their primary method.

Security Keys

A physical device that electronically authenticates a person’s identity by storing and retrieving some sort of personal information. Security keys come in many different form factors, including USB, Lightning, and NFC. Also referred to as a security token or authentication token.

Time-Based One-Time Passwords (TOTP)

Single-use passcodes that can be used as a verification method to authenticate a user to their account. To make use of a TOTP, a user must use a TOTP authenticator app, which generates the single-use passcodes. When a user is authenticating to their account, the generator implements an algorithm to create a one-time passcode based on the current time. Once displayed to the user, this password is valid for a limited time until it expires, at which time it’s no longer valid for login and the user must request a new password.

Two-Factor Authentication (2FA)

An older term for referring to MFA functionality. This term is deprecated at Salesforce.

Verification Method

A piece of evidence that a user presents when logging in to confirm their identity. Also referred to as a factor or authentication factor.

Salesforce products support several types of verification methods, including built-in authenticators, physical security keys, Salesforce Authenticator, and third-party TOTP authenticator apps (such as Google Authenticator or Authy). See also _Phishing-Resistant Verification Method_.